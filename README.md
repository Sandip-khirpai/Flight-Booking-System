# ✈️ BookMyFlight - Flight Booking System

<p align="center">

A modern **Full Stack Flight Booking System** built using **React.js** and **Spring Boot**, allowing customers to browse exclusive flight deals, book flights, and retrieve booking history while providing administrators with a complete dashboard to manage flight deals.

</p>

---

## 📖 Overview

BookMyFlight is a full-stack web application developed using **React.js** for the frontend and **Spring Boot** for the backend. The project demonstrates RESTful API development, CRUD operations, layered architecture, and seamless frontend-backend integration.

The application includes two major modules:

- **Customer Portal**
- **Admin Dashboard**

---

# ✨ Features

## 👤 Customer Module

- Browse exclusive flight deals
- Beautiful responsive flight cards
- Real-time countdown timer for offers
- Book flights using phone number
- View booking history
- Digital boarding pass interface

---

## 👨‍💼 Admin Module

- Create new flight deals
- Update existing deals
- Delete expired deals
- View all available deals
- Manage pricing and validity dates

---

## ⚙ Backend Features

- RESTful APIs
- Layered MVC Architecture
- Service Layer
- Repository Pattern
- Spring Data JPA
- H2 Database Integration
- Exception Handling

---

# 🛠 Tech Stack

### Frontend

- React.js
- Vite
- React Router DOM
- Axios
- CSS3

### Backend

- Java 17
- Spring Boot
- Spring MVC
- Spring Data JPA
- Maven

### Database

- H2 Database

### Tools

- Git
- GitHub
- IntelliJ IDEA
- VS Code
- Postman

---

# 🏗 Architecture

```
React Frontend
       │
   Axios API Calls
       │
Spring Boot REST API
       │
 ┌──────────────┐
 │ Controllers  │
 └──────────────┘
       │
 ┌──────────────┐
 │   Services   │
 └──────────────┘
       │
 ┌──────────────┐
 │ Repositories │
 └──────────────┘
       │
   H2 Database
```

---

# 📷 Application Screenshots

## 🏠 Home Page

Customers can browse available flight deals with attractive cards and countdown timers.

![](screenshots/home-page.png)

---

## 👨‍💼 Admin Dashboard

The administrator can create, edit, update and delete flight deals through a dedicated dashboard.

![](screenshots/admin-dashboard.png)

---

## 🎫 Booking History

Users can search bookings using their phone number and receive a digital boarding pass.

![](screenshots/booking-history.png)

---

# 📂 Project Structure

```
Flight-Booking-System
│
├── backend
│   ├── src
│   ├── pom.xml
│   └── application.properties
│
├── frontend
│   ├── src
│   ├── public
│   ├── package.json
│   └── vite.config.js
│
├── screenshots
│   ├── home-page.png
│   ├── admin-dashboard.png
│   └── booking-history.png
│
├── README.md
└── .gitignore
```

---

# 🚀 Installation

## Clone Repository

```bash
git clone https://github.com/yourusername/Flight-Booking-System.git
```

```
cd Flight-Booking-System
```

---

## Backend

```
cd backend
mvn spring-boot:run
```

Backend runs on

```
http://localhost:8080
```

---

## Frontend

```
cd frontend
npm install
npm run dev
```

Frontend runs on

```
http://localhost:5173
```

---

# 🔗 API Features

- Get All Flight Deals
- Create Flight Deal
- Update Flight Deal
- Delete Flight Deal
- Book Flight
- View Booking History

---

# 🎯 Learning Outcomes

During this project, I gained practical experience in:

- Full Stack Web Development
- React.js Development
- Spring Boot REST APIs
- MVC Architecture
- CRUD Operations
- React Router
- Axios Integration
- Spring Data JPA
- H2 Database
- Git & GitHub

---

# 🚀 Future Improvements

- JWT Authentication
- Admin Login
- User Registration
- MySQL Integration
- Docker Support
- Payment Gateway
- Email Confirmation
- Flight Search Filters
- Swagger Documentation
- Cloud Deployment (Render + Vercel)

---

# 👨‍💻 Author

**Sandip Malik**

B.Tech - Computer Science & Engineering

Jadavpur University

### GitHub

https://github.com/Sandip-khirpai

### LinkedIn

https://www.linkedin.com/in/sandip-malik-3bb590296/

### LeetCode

https://leetcode.com/u/sandip_721232/

---

# ⭐ If you like this project

Please consider giving it a **Star ⭐**.

It motivates me to build more open-source projects.

---

# 📄 License

This project is developed for educational and learning purposes.