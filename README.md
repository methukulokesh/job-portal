# 🚀 Job Portal App — MERN Stack Recruitment Platform

A scalable and modern **full-stack Job Portal Application** built using the **MERN Stack** that connects **students/job seekers** with **recruiters** through an intuitive and responsive platform.

Designed with a production-style architecture, this application includes secure authentication, role-based dashboards, job management, application tracking, and a polished UI powered by **Tailwind CSS**, **shadcn/ui**, and **Framer Motion**.

---

# 🌟 Features

## 🔐 Authentication & Security
- Secure user authentication using **JWT**
- Protected routes & middleware authorization
- Password hashing and token verification
- Persistent login sessions

## 👥 Role-Based Access Control

### 🎓 Student Dashboard
- Browse all available jobs
- Search & filter opportunities
- Apply to jobs instantly
- Track applied jobs and application status
- Manage personal profile

### 🧑‍💼 Recruiter Dashboard
- Create and publish job postings
- Edit or delete job listings
- View applicants for each job
- Manage all posted jobs from one dashboard

---

# 🎨 UI & UX

- Fully responsive design
- Built with **Tailwind CSS**
- Reusable UI components using **shadcn/ui**
- Smooth animations using **Framer Motion**
- Modern and clean interface
- Interactive cards, modals, and transitions

---

# 🛠️ Tech Stack

## Frontend
- React.js
- Tailwind CSS
- shadcn/ui
- Framer Motion
- React Router DOM
- Axios

## Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- Cloudinary

---

# 📂 Project Structure

```bash
job-portal/
│
├── client/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── hooks/
│   │   ├── utils/
│   │   ├── context/
│   │   └── App.jsx
│   │
│   └── package.json
│
├── server/
│   ├── controllers/
│   ├── routes/
│   ├── models/
│   ├── middleware/
│   ├── utils/
│   └── server.js
│
├── README.md
└── package.json
```

---

# 🔒 Authentication Flow

```text
User Registers/Login
        ↓
JWT Token Generated
        ↓
Protected API Access
        ↓
Role-Based Authorization
```




##  Configure Environment Variables

Create a `.env` file inside the `server/` directory.

```env
MONGODB_URI=your_mongodb_connection

PORT=8000

SECRET_KEY=your_secret_key

CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_SECRET_KEY=your_cloudinary_secret
CLOUDINARY_NAME=your_cloudinary_name

NODE_ENV=development
```

---

##  Install Dependencies

### Install Frontend Dependencies

```bash
cd client
npm install
```

### Install Backend Dependencies

```bash
cd ../server
npm install
```

---

##  Run the Project

### Start Backend Server

```bash
cd server
npm run dev
```

### Start Frontend Server

```bash
cd client
npm start
```

---

# 🌐 Application URLs

| Service | URL |
|---|---|
| Frontend | `http://localhost:5137` |
| Backend | `http://localhost:8000` |

---

# 🚀 Future Enhancements

- Resume upload system
- Email notifications
- Advanced job filtering
- AI-based job recommendations
- Real-time chat system
- OAuth Authentication
- Bookmark/Favorite jobs
- Interview scheduling

---
