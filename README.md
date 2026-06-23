# 🚀 Multi-Tenant Feature Flag Management System

A full-stack **Multi-Tenant Feature Flag Management System** built as part of the **Byepo Technologies Technical Interview Assignment**.

The application demonstrates a SaaS-style architecture where a **Super Admin** manages organizations, **Organization Admins** manage feature flags for their organization, and **End Users** can check whether a feature is enabled for their organization.

---

# 📖 Project Overview

This application provides three different roles:

- **Super Admin** – Creates and manages organizations.
- **Organization Admin** – Manages feature flags within their organization.
- **End User** – Checks whether a specific feature is enabled for their organization.

The project follows a clean layered architecture with role-based authentication, reusable frontend components, and RESTful backend APIs.

---

# 🏗️ Architecture

```text
                React + Vite Frontend
                        │
                        │ REST API
                        ▼
              Node.js + Express Backend
                        │
                  Prisma ORM
                        │
                        ▼
                 PostgreSQL Database
```

---

# 🛠️ Tech Stack

## Frontend

- React
- Vite
- JavaScript (ES6+)
- React Router DOM
- Context API
- Axios
- Tailwind CSS
- Ant Design
- React Hook Form
- Zod

## Backend

- Node.js
- Express.js
- Prisma ORM
- PostgreSQL
- JWT Authentication
- bcrypt
- Zod Validation

---

# 📂 Project Structure

```text
feature-flag-management-system/

├── frontend/
│   ├── src/
│   │   ├── api/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── constants/
│   │   ├── context/
│   │   ├── hooks/
│   │   ├── layouts/
│   │   ├── pages/
│   │   ├── routes/
│   │   ├── services/
│   │   └── utils/
│   ├── package.json
│   └── vite.config.js
│
├── backend/
│   ├── prisma/
│   │   ├── schema.prisma
│   │   └── migrations/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── repositories/
│   │   ├── routes/
│   │   ├── services/
│   │   ├── validations/
│   │   ├── utils/
│   │   └── errors/
│   ├── package.json
│   └── .env.example
│
├── README.md
└── .gitignore
```

---

# 👥 User Roles

## 👨‍💼 Super Admin

### Login

```
/super-admin/login
```

### Features

- Login using static credentials
- JWT Authentication
- View Organizations
- Create Organizations

---

## 🏢 Organization Admin

### Signup

```
/admin/signup
```

### Login

```
/admin/login
```

### Features

- Register Organization Admin
- Login
- Create Feature Flag
- Update Feature Flag
- Delete Feature Flag
- Enable / Disable Feature Flag
- Search Feature Flags
- Pagination
- Form Validation

---

## 👤 End User

### Feature Check

```
/user/check-feature
```

### Features

- Select Organization
- Enter Feature Key
- Check whether feature is enabled
- Display Enabled / Disabled result

---

# 🌐 Frontend Routes

| Route                        | Description                     |
| ---------------------------- | ------------------------------- |
| `/super-admin/login`         | Super Admin Login               |
| `/super-admin/organizations` | Organization Management         |
| `/admin/signup`              | Organization Admin Registration |
| `/admin/login`               | Organization Admin Login        |
| `/admin/features`            | Feature Flag Management         |
| `/user/check-feature`        | Feature Status Checker          |

---

# 🔗 Backend API Endpoints

## Authentication

| Method | Endpoint                      |
| ------ | ----------------------------- |
| POST   | `/api/auth/super-admin/login` |
| POST   | `/api/auth/signup`            |
| POST   | `/api/auth/login`             |

---

## Organizations

| Method | Endpoint             |
| ------ | -------------------- |
| GET    | `/api/organizations` |
| POST   | `/api/organizations` |

---

## Feature Flags

| Method | Endpoint              |
| ------ | --------------------- |
| GET    | `/api/features`       |
| POST   | `/api/features`       |
| PUT    | `/api/features/:id`   |
| DELETE | `/api/features/:id`   |
| PATCH  | `/api/features/:id`   |
| POST   | `/api/features/check` |

---

# 🔐 Authentication Flow

## Super Admin

```text
Login
   │
   ▼
JWT Token
   │
   ▼
Protected Routes
```

## Organization Admin

```text
Signup
   │
   ▼
Login
   │
   ▼
JWT Token
   │
   ▼
Protected Routes
```

---

# ✨ Features Implemented

## Super Admin

- ✅ Static Login
- ✅ JWT Authentication
- ✅ Create Organization
- ✅ View Organizations

## Organization Admin

- ✅ Signup
- ✅ Login
- ✅ Create Feature Flag
- ✅ Update Feature Flag
- ✅ Delete Feature Flag
- ✅ Enable / Disable Feature Flag
- ✅ Search
- ✅ Pagination
- ✅ Zod Validation

## End User

- ✅ Select Organization
- ✅ Enter Feature Key
- ✅ Check Feature Status

---

# 🔒 Security

- JWT Authentication
- Password Hashing using bcrypt
- Protected Routes
- Role-Based Authorization
- Request Validation using Zod
- Helmet Security Middleware
- CORS Configuration
- Environment Variables

---

# 🗄️ Database

Database: **PostgreSQL**

ORM: **Prisma**

Tables

- Organizations
- Users
- FeatureFlags

---

# ⚙️ Installation

## 1. Clone Repository

```bash
git clone <your-github-repository-url>
```

```bash
cd feature-flag-management-system
```

---

# 🚀 Backend Setup

```bash
cd backend
```

Install dependencies

```bash
npm install
```

Create a `.env` file from `.env.example`

```env
PORT=5000

DATABASE_URL=your_database_url

JWT_SECRET=your_secret_key

SUPER_ADMIN_EMAIL=admin@example.com

SUPER_ADMIN_PASSWORD=Admin@123
```

Run Prisma Migration

```bash
npx prisma migrate dev
```

Generate Prisma Client

```bash
npx prisma generate
```

Start Backend

```bash
npm run dev
```

Backend URL

```
http://localhost:5000
```

---

# 🎨 Frontend Setup

```bash
cd frontend
```

Install dependencies

```bash
npm install
```

Create `.env`

```env
VITE_API_BASE_URL=http://localhost:5000/api
```

Start Frontend

```bash
npm run dev
```

Frontend URL

```
http://localhost:5173
```

---

# 🔑 Demo Credentials

## Super Admin

Configure these credentials in the backend `.env` file.

```env
SUPER_ADMIN_EMAIL=admin@example.com

SUPER_ADMIN_PASSWORD=Admin@123
```

Use the above credentials to log in through:

```
http://localhost:5173/super-admin/login
```

---

# 📋 Assignment Checklist

## Super Admin

- ✅ Login
- ✅ Create Organization
- ✅ View Organizations

## Organization Admin

- ✅ Signup
- ✅ Login
- ✅ Create Feature Flag
- ✅ Update Feature Flag
- ✅ Delete Feature Flag
- ✅ Enable / Disable Feature Flag

## End User

- ✅ Check Feature Status

## Backend

- ✅ Node.js & Express
- ✅ PostgreSQL
- ✅ Prisma ORM
- ✅ JWT Authentication
- ✅ Zod Validation
- ✅ Role-Based Authorization

---

# 💡 Design Decisions

- Used **Prisma ORM** for type-safe and maintainable database access.
- Chose **PostgreSQL** for structured relational data and multi-tenant support.
- Used **Context API** for lightweight frontend state management.
- Implemented **JWT Authentication** without third-party providers, as required.
- Used **Zod** for request validation.
- Followed a layered architecture (**Routes → Controllers → Services → Repositories → Prisma**) for maintainability and separation of concerns.
- Built reusable React components to improve scalability and code reuse.

---

# 👨‍💻 Author

**Yuvas Pravin**

React Developer | Full Stack Developer

---

**Thank you for reviewing this assignment.**
