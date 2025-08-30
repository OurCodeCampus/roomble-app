const User = require("../models/user");
// signup redirect page
module.exports.signupPage = (req, res) => {
  res.render("users/signup");
};

// signup user
module.exports.signup = async (req, res, next) => {
  try {
    const { username, email, password } = req.body;

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      req.flash("error", "User already registered");
      return res.redirect("/signup");
    }

    const newUser = new User({ username, email });
    const registeredUser = await User.register(newUser, password);
    req.login(registeredUser, (err) => {
      if (err) return next(err);
      req.flash("success", "Successfully registered new user");
      res.redirect("/"); // show message on home page
    });
  } catch (err) {
    console.log(err);
    req.flash("error", "Something went wrong");
    res.redirect("/signup");
  }
};

// login redirect page
module.exports.loginPage = (req, res) => {
  res.render("users/login");
};
//login user
module.exports.login = (req, res) => {
  req.flash("success", "Welcome back!");
  let redirectUrl = res.locals.redirectUrl || "/";
  res.redirect(redirectUrl);
};
// logout
module.exports.logout = (req, res, next) => {
  req.logout((err) => {
    if (err) {
      return next(err);
    }
    req.flash("success", "Logged you out!");
    res.redirect("/");
  });
};
