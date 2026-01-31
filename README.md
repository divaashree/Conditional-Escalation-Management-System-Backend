# Conditional Escalation Management System — Backend

## 📌 Overview

The Conditional Escalation Management System is a role-based backend application designed to manage issues with automatic escalation based on predefined conditions such as severity and time.

The system supports three user roles:

- **REPORTER** — Creates issues and views personal submissions  
- **HANDLER** — Manages non-escalated issues and updates their status  
- **ESCALATION_MANAGER** — Reviews escalated issues and resolves them  

The backend is built using Node.js and Express, with MongoDB Atlas for persistence and JWT-based authentication for security.  
Automatic escalation ensures critical or unattended issues are routed to higher authority.

---

## 🚀 Live Deployment

**Base URL**

https://conditional-escalation-management-system.onrender.com

---

## 🛠 Tech Stack

- Node.js  
- Express.js  
- MongoDB Atlas  
- Mongoose  
- JSON Web Tokens (JWT)  
- bcryptjs  
- Render (Cloud Deployment)

---

## ✨ Key Features

- Role-based authentication and authorization
- Secure password hashing with bcrypt
- JWT-based session management
- Issue lifecycle management
- Automatic escalation based on:
  - Severity threshold (≥ 4)
  - Time threshold (5 minutes unresolved)
- Handler restriction on escalated issues
- Manager-only resolution of escalated issues
- Cloud-hosted MongoDB with persistent storage
- Deployed production backend on Render

---

## 👥 User Roles & Responsibilities

### REPORTER
- Register and login
- Create issues
- View own issues

### HANDLER
- View all non-escalated issues
- Update issue status
- Cannot modify escalated issues

### ESCALATION_MANAGER
- View escalated issues
- Resolve escalated issues

---

## ⚙️ Escalation Rules

1. Any issue with **severity ≥ 4** is escalated immediately.
2. Any issue remaining unresolved for more than **5 minutes** is escalated automatically.
3. Once escalated:
   - HANDLER access is blocked
   - Only ESCALATION_MANAGER can resolve the issue.

---

## 📡 API Endpoints

### Authentication

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/auth/register | Register a new user |
| POST | /api/auth/login | Login user and receive JWT |

---

### Reporter

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/issues | Create a new issue |
| GET | /api/issues/my | View own issues |

---

### Handler

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/issues | View all non-escalated issues |
| PUT | /api/issues/:id | Update issue status |

---

### Escalation Manager

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/issues/escalated | View escalated issues |
| PUT | /api/issues/:id/resolve | Resolve escalated issue |

---

## 🗄 Database

MongoDB Atlas is used as the primary database.

Collections:
- `users`
- `issues`

---

## ✅ Conclusion

This project demonstrates a complete backend implementation of a Conditional Escalation Management System with secure authentication, role-based access control, automated escalation logic, and cloud deployment.

Through this system, issues can be efficiently reported, handled, escalated, and resolved based on severity and response time. The architecture emphasizes clean separation of concerns, scalable design, and real-world backend practices such as JWT authentication, MongoDB integration, and RESTful API development.

The application is fully deployed and operational, showcasing practical experience in backend engineering, API design, database management, and DevOps fundamentals. This project serves as a strong foundation for building production-ready systems and reflects hands-on proficiency with modern web technologies.
