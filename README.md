# ServeEase - Local Services Booking Platform

ServeEase is a full-stack web application designed for booking local services like plumbers, electricians, carpenters, etc. It features a modern, responsive frontend and a robust Node.js/Express backend with MongoDB integration.

## Features

- **Authentication**: Secure user registration and login using JWT and bcrypt.
- **Service Browsing**: Search and filter services by category, price, and rating.
- **Booking System**: Book services with date and time slot selection.
- **User Dashboard**: View and manage personal bookings.
- **Admin Dashboard**: Overview of platform stats, manage services (CRUD), and update booking statuses.
- **Reviews & Ratings**: Users can leave reviews for completed services.

## Tech Stack

- **Frontend**: HTML5, CSS3 (Bootstrap 5), Vanilla JavaScript
- **Backend**: Node.js, Express.js
- **Database**: MongoDB (via Mongoose ODM)
- **Auth**: JSON Web Tokens (JWT)
- **File Uploads**: Multer (for service images)

## Project Structure

```
serveease/
├── backend/
│   ├── config/          # DB connection
│   ├── controllers/     # API logic
│   ├── middleware/      # JWT & Role verification
│   ├── models/          # Mongoose schemas
│   ├── routes/          # API endpoints
│   ├── public/uploads/  # Uploaded service images
│   ├── .env             # Environment variables
│   ├── seed.js          # Sample data script
│   └── server.js        # Main entry point
├── frontend/
│   ├── assets/          # CSS, JS, and Images
│   ├── admin/           # Admin protected pages
│   ├── index.html       # Homepage
│   └── ...              # Other user pages
└── README.md
```

## Setup Instructions

### Prerequisites
- Node.js installed
- MongoDB installed and running locally

### Backend Setup
1. Navigate to the `backend/` directory.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Configure environment variables in `.env`:
   ```
   PORT=5000
   MONGO_URI=mongodb://localhost:27017/serveease
   JWT_SECRET=serveease_secret_key_2024
   NODE_ENV=development
   ```
4. Seed the database with sample data:
   ```bash
   node seed.js
   ```
5. Start the server:
   ```bash
   npm start
   ```

### Frontend Setup
1. The frontend consists of static HTML files. No build step is required.
2. Open `frontend/index.html` in your browser.
3. Ensure the backend server is running on port 5000 for API calls to work.

## Admin Access
- **Email**: admin@serveease.com
- **Password**: admin123
