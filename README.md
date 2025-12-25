# 💰 MoneyMinder - Expense Tracker MVP

![Version](https://img.shields.io/badge/version-1.0.0-blue.svg)
![License](https://img.shields.io/badge/license-MIT-green.svg)

MoneyMinder is a modern, full-stack **Expense Tracker** application built for simplicity and speed. This MVP demonstrates clean architecture, modern UI/UX design, and effective state management without the complexity of production-grade infrastructure.

---

## 📋 Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [API Documentation](#api-documentation)
- [Frontend Architecture](#frontend-architecture)
- [Backend Architecture](#backend-architecture)
- [Usage Guide](#usage-guide)
- [Troubleshooting](#troubleshooting)
- [MVP Limitations](#mvp-limitations)
- [Future Enhancements](#future-enhancements)

---

## 🎯 Overview

MoneyMinder helps individuals track their daily expenses through an intuitive interface. Users can:
- Create an account and log in
- Add expenses with categories, amounts, and dates
- View spending summaries with visual charts
- Track recent transactions in chronological order

**Project Goal:** Build a production-ready MVP showcasing full-stack development skills with React, Node.js, and modern design patterns.

---

## ✨ Features

### 1️⃣ Landing Page
- Professional hero section with clear value proposition
- "Track expenses. Understand spending." tagline
- Quick access to Login and Sign Up
- Feature highlights (Track, Visualize, Control)
- Responsive mobile-first design

### 2️⃣ Authentication System
**Signup**
- Email and password validation
- Password confirmation check
- Minimum 6-character password requirement
- Duplicate user detection
- Auto-login after successful registration

**Login**
- Simple credential validation
- Session storage in `localStorage`
- Auto-redirect to dashboard for logged-in users

### 3️⃣ Dashboard (Core Feature)
**Top Navigation Bar**
- App branding
- User email display
- Logout functionality

**Summary Cards**
- **Total Expenses**: Aggregate spending amount
- **Transaction Count**: Number of recorded expenses

**Expense Form**
- Title input (e.g., "Groceries")
- Amount input (numeric, positive values only)
- Category dropdown:
  - Food
  - Travel
  - Shopping
  - Bills
  - Other
- Date picker (defaults to today)
- Loading states during submission
- Form reset after successful submission

**Recent Transactions List**
- Sorted by date (newest first)
- Color-coded category badges
- Clear amount display
- Empty state message when no expenses exist

**Spending Visualization**
- Interactive Pie Chart (Recharts library)
- Automatic category-based aggregation
- Hover tooltips showing exact values
- Dynamic color coding

---

## 🛠 Tech Stack

### Frontend
| Technology | Purpose |
|------------|---------|
| **React 18** | UI framework with hooks |
| **Vite** | Fast build tool and dev server |
| **TailwindCSS** | Utility-first CSS framework |
| **React Router v6** | Client-side routing |
| **Axios** | HTTP client with interceptors |
| **Recharts** | Data visualization library |
| **Lucide React** | Modern icon library |

### Backend
| Technology | Purpose |
|------------|---------|
| **Node.js** | JavaScript runtime |
| **Express.js** | Web application framework |
| **CORS** | Cross-origin resource sharing |
| **Body Parser** | Request body parsing middleware |
| **File System (fs)** | JSON-based data persistence |

---

## 📁 Project Structure

```
MoneyMinder/
├── backend/
│   ├── src/
│   │   ├── config/
│   │   │   └── db.js                 # JSON database wrapper
│   │   ├── models/
│   │   │   ├── User.js               # User model logic
│   │   │   └── Expense.js            # Expense model logic
│   │   ├── controllers/
│   │   │   ├── auth.controller.js    # Authentication handlers
│   │   │   └── expense.controller.js # Expense CRUD handlers
│   │   ├── routes/
│   │   │   ├── auth.routes.js        # Auth endpoints
│   │   │   └── expense.routes.js     # Expense endpoints
│   │   ├── middleware/
│   │   │   └── auth.middleware.js    # Simple auth check
│   │   ├── app.js                    # Express app setup
│   │   └── server.js                 # Server entry point
│   ├── package.json
│   └── data.json                     # Auto-generated database
│
├── frontend/
│   ├── src/
│   │   ├── api/
│   │   │   └── api.js                # Axios configuration
│   │   ├── components/
│   │   │   ├── ExpenseForm.jsx       # Add expense form
│   │   │   ├── ExpenseList.jsx       # Transaction list
│   │   │   ├── ExpenseChart.jsx      # Pie chart visualization
│   │   │   └── SummaryCards.jsx      # Stats cards
│   │   ├── pages/
│   │   │   ├── Landing.jsx           # Home page
│   │   │   ├── Login.jsx             # Login page
│   │   │   ├── Signup.jsx            # Registration page
│   │   │   └── Dashboard.jsx         # Main app view
│   │   ├── App.jsx                   # Root component with routing
│   │   ├── main.jsx                  # React entry point
│   │   └── index.css                 # Global styles + Tailwind
│   ├── package.json
│   ├── vite.config.js                # Vite configuration
│   ├── tailwind.config.js            # Tailwind theme
│   ├── postcss.config.js
│   └── index.html
│
└── README.md                          # This file
```

---

## 🚀 Getting Started

### Prerequisites
- **Node.js** v16+ and npm installed
- A modern web browser (Chrome, Firefox, Edge)

### Installation

#### 1. Clone/Navigate to Project
```bash
cd MoneyMinder
```

#### 2. Backend Setup
```bash
cd backend
npm install
npm start
```
**Expected Output:**
```
Server running on port 5000
```

#### 3. Frontend Setup (New Terminal)
```bash
cd frontend
npm install
npm run dev
```
**Expected Output:**
```
VITE ready in xxx ms
➜  Local:   http://localhost:5173/
```

#### 4. Access Application
Open your browser and navigate to **http://localhost:5173** (or the port shown in your terminal).

---

## 📡 API Documentation

### Base URL
```
http://localhost:5000/api
```

### Endpoints

#### **Health Check**
```http
GET /api/health
```
**Response:**
```json
{
  "status": "ok",
  "timestamp": "2025-12-25T10:00:00.000Z"
}
```

---

#### **User Registration**
```http
POST /api/auth/signup
```
**Request Body:**
```json
{
  "email": "user@example.com",
  "password": "password123",
  "confirmPassword": "password123"
}
```
**Success Response (201):**
```json
{
  "message": "User created successfully",
  "user": {
    "_id": "1234567890",
    "email": "user@example.com"
  }
}
```
**Error Responses:**
- `400`: Missing fields or password mismatch
- `409`: User already exists

---

#### **User Login**
```http
POST /api/auth/login
```
**Request Body:**
```json
{
  "email": "user@example.com",
  "password": "password123"
}
```
**Success Response (200):**
```json
{
  "message": "Login successful",
  "user": {
    "_id": "1234567890",
    "email": "user@example.com"
  }
}
```
**Error Response:**
- `401`: Invalid credentials

---

#### **Add Expense**
```http
POST /api/expenses
Headers: x-user-id: {userId}
```
**Request Body:**
```json
{
  "title": "Groceries",
  "amount": 45.50,
  "category": "Food",
  "date": "2025-12-25"
}
```
**Success Response (201):**
```json
{
  "_id": "9876543210",
  "title": "Groceries",
  "amount": 45.5,
  "category": "Food",
  "date": "2025-12-25",
  "userId": "1234567890",
  "createdAt": "2025-12-25T10:00:00.000Z"
}
```

---

#### **Get User Expenses**
```http
GET /api/expenses
Headers: x-user-id: {userId}
```
**Success Response (200):**
```json
[
  {
    "_id": "9876543210",
    "title": "Groceries",
    "amount": 45.5,
    "category": "Food",
    "date": "2025-12-25",
    "userId": "1234567890",
    "createdAt": "2025-12-25T10:00:00.000Z"
  }
]
```

---

## 🎨 Frontend Architecture

### Routing (React Router v6)
- `/` - Landing page
- `/login` - Login page
- `/signup` - Signup page
- `/dashboard` - Main application (protected)

### State Management
- **Local State**: React `useState` for form inputs and loading states
- **Session Storage**: `localStorage` for user authentication persistence
- **API State**: Real-time data fetching with Axios

### Key Design Patterns
1. **Component Composition**: Reusable components (Cards, Forms, Lists)
2. **Separation of Concerns**: API layer isolated in `api/api.js`
3. **Error Boundaries**: Graceful error handling with user feedback
4. **Responsive Design**: Mobile-first with Tailwind breakpoints

---

## ⚙️ Backend Architecture

### MVC Pattern
- **Models**: Data access layer (User, Expense)
- **Controllers**: Business logic (auth, expense operations)
- **Routes**: API endpoint definitions

### Middleware
- **CORS**: Enables cross-origin requests
- **Body Parser**: Parses JSON request bodies
- **Auth Middleware**: Validates `x-user-id` header

### Data Persistence
- **Database**: `data.json` file created automatically
- **Schema**:
  ```json
  {
    "users": [
      {
        "_id": "timestamp",
        "email": "string",
        "password": "string",
        "createdAt": "ISO date"
      }
    ],
    "expenses": [
      {
        "_id": "timestamp",
        "title": "string",
        "amount": number,
        "category": "string",
        "date": "ISO date",
        "userId": "string",
        "createdAt": "ISO date"
      }
    ]
  }
  ```

---

## 📖 Usage Guide

### Step-by-Step Walkthrough

1. **Open Landing Page**
   - Navigate to `http://localhost:5173`
   - Click "Sign Up" or "Get Started Free"

2. **Create Account**
   - Enter email (e.g., `demo@example.com`)
   - Enter password (min 6 characters)
   - Confirm password
   - Click "Sign Up"
   - You'll be auto-redirected to Dashboard

3. **Add Your First Expense**
   - Fill in the expense form:
     - Title: "Coffee"
     - Amount: 5.50
     - Category: Food
     - Date: (auto-filled to today)
   - Click "Add Expense"

4. **View Analytics**
   - Check Summary Cards for total spending
   - See the transaction in Recent Transactions
   - View category distribution in the Pie Chart

5. **Add More Expenses**
   - Add expenses in different categories
   - Watch the chart update dynamically

6. **Logout**
   - Click "Logout" in the top navigation
   - You'll return to the landing page

---

## 🔧 Troubleshooting

### Port Already in Use
**Problem:** Backend shows `EADDRINUSE` error on port 5000

**Solution:**
```bash
# Windows
netstat -ano | findstr :5000
taskkill /PID <pid> /F

# Mac/Linux
lsof -ti:5000 | xargs kill -9
```

### Frontend Not Loading
**Problem:** Browser shows "Cannot connect" or blank page

**Solutions:**
1. Check if Vite dev server is running (should show green "VITE ready")
2. Check the exact port in terminal output (might be 5174 instead of 5173)
3. Clear browser cache and hard refresh (Ctrl+Shift+R)

### Dependencies Not Installing
**Problem:** `npm install` fails

**Solution:**
```bash
# Clear npm cache
npm cache clean --force

# Delete node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

### Data Not Persisting
**Problem:** Data disappears after restart

**Check:** Ensure `data.json` exists in the `backend/` directory. If missing, it will be auto-created on first API call.

---

## 🔒 MVP Limitations

This is an **educational MVP** with intentional simplifications:

| Security Feature | Status | Reason |
|------------------|--------|--------|
| Password Hashing | ❌ Not Implemented | MVP Speed |
| JWT/Token Auth | ❌ Not Implemented | Reduced Complexity |
| HTTPS | ❌ Not Implemented | Local Development |
| Rate Limiting | ❌ Not Implemented | Prototype Only |
| Input Sanitization | ⚠️ Basic Only | MVP Scope |
| CSRF Protection | ❌ Not Implemented | MVP Scope |

**⚠️ IMPORTANT:** This application is **NOT production-ready**. Do not use real passwords or deploy to public servers without implementing proper security measures.

---

## 🚀 Future Enhancements

### Phase 2 (Security & Auth)
- [ ] Password hashing (bcrypt)
- [ ] JWT-based authentication
- [ ] Refresh token mechanism
- [ ] Rate limiting with express-rate-limit

### Phase 3 (Features)
- [ ] Edit/Delete expenses
- [ ] Monthly/yearly filtering
- [ ] Export data to CSV
- [ ] Category management (custom categories)
- [ ] Multi-currency support
- [ ] Budget limits and alerts

### Phase 4 (Database & Deployment)
- [ ] MongoDB/PostgreSQL integration
- [ ] Docker containerization
- [ ] CI/CD pipeline
- [ ] Cloud deployment (AWS/Vercel)
- [ ] Database backups

### Phase 5 (Advanced)
- [ ] AI-powered spending insights
- [ ] Receipt scanning (OCR)
- [ ] Multi-user support
- [ ] Recurring expenses
- [ ] Mobile app (React Native)

---

## 📄 License

This project is licensed under the MIT License - free to use for educational purposes.

---

## 👨‍💻 Developer Notes

**Built with ❤️ as a Full-Stack MVP Demo**

This project demonstrates:
✅ Clean code architecture  
✅ Modern UI/UX principles  
✅ RESTful API design  
✅ Responsive web design  
✅ Error handling & validation  
✅ State management  

**Contact:** For questions or feedback, feel free to reach out or open an issue.

---

**Happy Coding! 🎉**
