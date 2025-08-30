if (process.env.NODE_ENV != "production") {
  require("dotenv").config()
}
const express = require("express")
const mongoose = require("mongoose")
const app = express()
const path = require("path")
const methodOverride = require("method-override")
const ejsMate = require("ejs-mate")
const listingRoute = require("./routes/listingRoute")
const reviewRoute = require("./routes/reviewRoute")
const session = require("express-session")
const MongoStore = require("connect-mongo")
const flash = require("connect-flash")
const passport = require("passport")
const LocalStrategy = require("passport-local")
const User = require("./models/user")
const userRoute = require("./routes/userRoute")
const helmet = require("helmet")
const contactMail = require("./routes/sendMail")
const feedbackRoute = require("./routes/feedbackRoute")

const port = process.env.PORT || 3000
const MONGO_ATLAS_URL = process.env.ATLAS_DB_URL

// CSP middleware - routes se pehle add karo
const scriptSrcUrls = [
  "https://cdnjs.cloudflare.com", // leaflet.js
]

const styleSrcUrls = [
  "https://cdnjs.cloudflare.com", // leaflet.css
]

const connectSrcUrls = [
  "https://tile.openstreetmap.org", // tiles ke liye
]
app.use(
  helmet({
    contentSecurityPolicy: {
      useDefaults: false, // Default strict rules ko disable kar diya
      directives: {
        defaultSrc: ["'self'"], // Sirf apne site ke resources allowed
        scriptSrc: ["'self'", "'unsafe-inline'", ...scriptSrcUrls], // JS ke liye
        styleSrc: [
          "'self'",
          "'unsafe-inline'",
          "https://fonts.googleapis.com",
          "https://cdnjs.cloudflare.com",
          ...scriptSrcUrls,
        ], // CSS ke liye
        fontSrc: [
          "'self'",
          "https://fonts.gstatic.com",
          "https://cdnjs.cloudflare.com",
        ], // Fonts ke liye
        imgSrc: [
          "'self'",
          ,
          "blob:",
          "data:",
          "https://res.cloudinary.com",
          "https://*.tile.openstreetmap.org",
        ], // Images ke liye
        connectSrc: ["'self'", ...connectSrcUrls], // API calls ke liye
        objectSrc: ["'none'"], // Object/embed tag block
        baseUri: ["'self'"],
        frameAncestors: ["'self'"],
        frameSrc: ["'self'", "https://www.google.com"],
        mediaSrc: ["'self'", "blob:", "data:"],
      },
    },
  })
)

app.set("view engine", "ejs")
app.set("views", path.join(__dirname, "views"))
app.use(express.urlencoded({ extended: true }))
app.use(methodOverride("_method"))
app.engine("ejs", ejsMate)
app.use(express.static(path.join(__dirname, "/public")))
app.use(express.static(path.join(__dirname, "/public/js")))
app.use(express.static(path.join(__dirname, "/public/css")))

const store = MongoStore.create({
  mongoUrl: MONGO_ATLAS_URL,
  crypto: {
    secret: process.env.SECRET,
  },
  touchAfter: 24 * 3600,
})

store.on("error", (err) => {
  console.log("ERROR IN MONGO SESSION STORE", err)
})
const sessionOptions = {
  store: store,
  secret: process.env.SECRET,
  resave: false,
  saveUninitialized: true,
  cookie: {
    expires: Date.now() + 1000 * 60 * 60 * 24 * 3,
    maxAge: 1000 * 60 * 60 * 2 * 3,
    httpOnly: true,
  },
}

app.use(session(sessionOptions))
app.use(flash())

app.use(passport.initialize())
app.use(passport.session())
passport.use(new LocalStrategy({ usernameField: "email" }, User.authenticate()))
passport.serializeUser(User.serializeUser())
passport.deserializeUser(User.deserializeUser())

async function main() {
  try {
    await mongoose.connect(MONGO_ATLAS_URL)
    console.log("Connected to MongoDB")
  } catch (error) {
    console.error("Error connecting to MongoDB:", error)
    process.exit(1) // Exit the process with failure
  }
}
main().catch((error) => {
  console.error("Error in main function:", error)
  process.exit(1) // Exit the process with failure
})

// routes

app.use((req, res, next) => {
  res.locals.success = req.flash("success")
  res.locals.error = req.flash("error")
  res.locals.curUser = req.user
  next()
})
app.use("", listingRoute)
app.use("", reviewRoute)
app.use("", userRoute)
app.use(contactMail)
app.use(feedbackRoute)

// 404 error page
app.use((req, res) => {
  res.status(404).render("404")
})

app.listen(port, () => {
  console.log(`server running port at : ${port}`)
})
