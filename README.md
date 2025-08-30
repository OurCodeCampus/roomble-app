# Wanderlust Web
A dynamic full-stack Node.js web application with Express, EJS, and MongoDB, featuring Cloudinary integration for image uploads and secure user authentication using Passport.js.

## Features

- User signup and login with Passport.js
- Dynamic travel listings
- Upload images using Cloudinary
- Flash messages for success/error notifications
- Responsive UI with EJS templates
- Session management with express-session

## Technologies Used

- Node.js
- Express.js
- EJS Templates
- MongoDB (Atlas)
- Cloudinary (Image Uploads)
- Passport.js (Authentication)
- Multer (File Upload)

## Installation
npm install

1. Clone the repository:


2. Navigate to project folder:
cd wanderlust-app

4. Create a `.env` file and add your environment variables (MongoDB URI, Cloudinary keys, session secret)
5. Start the server:

6. Visit `http://localhost:3000` in your browser

## Deployment

This project can be deployed on Render:

1. Connect GitHub repo to Render
2. Set environment variables on Render dashboard
3. Build command: `npm install`
4. Start command: `npm start`
5. Access your live site via Render-provided URL
