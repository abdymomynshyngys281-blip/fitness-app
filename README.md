🏋️‍♂️ Fitness App – Full Stack Web Application

Final Project Report

1. Introduction

This project is a full-stack web application called Fitness App.
It was developed to simulate a real-world fitness management system where users can:

Register and log into the system

View available trainers

Browse fitness classes

Book classes

Manage their own bookings

Purchase membership plans

The goal of the project was to practice full-stack development, including backend APIs, authentication, database integration, and frontend interaction with a server.

2. Technologies Used
💻 Frontend

HTML5

CSS3 (Glass-style modern UI)

Bootstrap 5

Vanilla JavaScript (ES6)

⚙ Backend

Node.js

Express.js

MongoDB

Mongoose

JWT (JSON Web Token) Authentication

🛠 Development Tools

Visual Studio Code

Postman (API testing)

Git & GitHub (version control)

3. System Architecture

The application follows a client–server architecture:

The frontend (HTML/CSS/JS) sends requests to the backend API.

The backend (Node.js + Express) processes requests and interacts with the database.

The database (MongoDB) stores users, classes, trainers, bookings, and membership plans.

Frontend (Browser) → Express API → MongoDB Database


Authentication is handled using JWT tokens, which are stored in the browser and sent with protected API requests.

4. Database Models

The system uses several MongoDB collections:

👤 User

name

email

passwordHash

membership (reference to MembershipPlan)

🏋 Trainer

name

specialization

📅 Class

title

date

duration

maxParticipants

trainer (reference)

📝 Booking

user (reference)

class (reference)

createdAt

💳 MembershipPlan

name

price

durationInDays

description

5. Backend Functionality

The backend exposes REST API endpoints:

🔐 Authentication

POST /api/auth/register – Create new user

POST /api/auth/login – Login and receive JWT

🏋 Trainers

GET /api/trainers – Get all trainers

📅 Classes

GET /api/classes – Get all fitness classes

📝 Bookings

POST /api/bookings – Create a booking (authenticated)

GET /api/bookings/me – Get current user’s bookings

💳 Memberships

GET /api/memberships – Get membership plans

PUT /api/users/membership – Assign membership to user

Protected routes require an Authorization header with JWT.

6. Frontend Functionality

After login, the user sees a dashboard with four main sections:

1️⃣ Classes

Users can view available classes and click Book to reserve a spot.

2️⃣ My Bookings

Users can see only their own bookings, including:

Class title

Trainer

Class date

Booking date

3️⃣ Trainers

Displays trainer cards with their specialization.

4️⃣ Memberships

Users can view membership plans and activate one by clicking Buy Membership.

All frontend data is loaded dynamically using JavaScript fetch requests to the backend API.

7. Authentication & Security

Passwords are stored securely using hashing.

JWT tokens are issued on login.

Protected endpoints verify the token using middleware.

Only authenticated users can create bookings or purchase memberships.

8. Challenges Faced

During development, several issues were solved:

Fixing route and controller errors

Connecting frontend to correct API endpoints

Handling JSON vs HTML responses

Implementing protected routes using JWT

Updating user membership correctly

These challenges improved understanding of debugging, API structure, and authentication.

9. Result

The final application is a working full-stack system where:

✅ Users can register and log in
✅ JWT authentication is implemented
✅ Classes and trainers are displayed
✅ Users can book classes
✅ Users can view their bookings
✅ Membership plans can be purchased
✅ Backend and frontend communicate correctly

10. Conclusion

This project successfully demonstrates the development of a modern full-stack web application using Node.js, Express, MongoDB, and a dynamic frontend.

It helped to gain practical experience with:

REST API design

Authentication using JWT

Database modeling with Mongoose

Frontend–backend integration

Real-world project structure

The Fitness App is a strong example of a beginner-to-intermediate full-stack project.




# 🏋️ Fitness App – Full Stack Project

Full stack fitness management app with authentication, class booking, trainers and memberships.

## 🚀 Tech Stack

**Frontend**
- HTML
- CSS (Glass UI)
- Vanilla JavaScript

**Backend**
- Node.js
- Express.js
- MongoDB (Mongoose)
- JWT Authentication

---

## 🔐 Features

- User registration & login (JWT)
- View trainers
- Browse fitness classes
- Book classes
- View personal bookings
- Buy membership plans
- Secure API with protected routes

---

## 🛠 Installation

```bash
git clone https://github.com/abdymomynshyngys281-blip/fitness-app.git
cd fitness-app
npm install
Create .env file:

MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
Start server:

npm run dev
App runs on:

http://localhost:5050
📌 Author
Shyngys Abdimomyn
Full Stack Developer Student 🚀

