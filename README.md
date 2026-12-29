# Advanced Task Manager Backend 🚀

A RESTful Task Management API built using **Node.js, Express.js, and MongoDB**. This project supports user authentication, secure task management, task filtering, searching, sorting, and pagination.

## ✨ Features

### 🔐 Authentication & Authorization
- User Registration and Login
- Password Hashing using bcryptjs
- JWT-based Authentication
- Protected Routes
- User-specific Task Access

### 📝 Task Management (CRUD)
- Create new tasks
- Retrieve all tasks
- Get a task by ID
- Update existing tasks
- Delete tasks

### ⚡ Advanced Features
- Task Status Management (Pending, In Progress, Completed)
- Search Tasks
- Filter by Status and Priority
- Sort Tasks
- Pagination
- Input Validation
- Centralized Error Handling

## 🛠️ Tech Stack

- **Backend:** Node.js, Express.js
- **Database:** MongoDB
- **ODM:** Mongoose
- **Authentication:** JSON Web Token (JWT)
- **Password Security:** bcryptjs
- **Environment Variables:** dotenv
- **Development Tool:** Nodemon

## 📂 Project Structure

```text
backend/
│
├── src/
│   ├── config/
│   │   └── db.js
│   │
│   ├── models/
│   │   ├── user.model.js
│   │   └── task.model.js
│   │
│   ├── controllers/
│   │   ├── auth.controller.js
│   │   └── task.controller.js
│   │
│   ├── routes/
│   │   ├── auth.routes.js
│   │   └── task.routes.js
│   │
│   ├── middleware/
│   │   └── auth.middleware.js
│   │
│   └── app.js
│
├── server.js
├── .env
├── .gitignore
└── package.json
```

## ⚙️ Installation & Setup

**1. Clone the repository**

```bash
git clone https://github.com/lcharanteja999-web/Task-Managment-Backend.git
```

**2. Navigate to the project directory**

```bash
cd backend
```

**3. Install dependencies**

```bash
npm install
```

**4. Configure environment variables**

Create a `.env` file in the project root:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
JWT_EXPIRES_IN=1d
```

**5. Start the development server**

```bash
npm run dev
```

Server runs at:

`http://localhost:5000`

## 🔗 API Endpoints

### Authentication

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register a user |
| POST | `/api/auth/login` | Login a user |

### Tasks

All task routes require JWT authentication.

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/tasks` | Create a task |
| GET | `/api/tasks` | Get all user tasks |
| GET | `/api/tasks/:id` | Get task by ID |
| PUT | `/api/tasks/:id` | Update a task |
| DELETE | `/api/tasks/:id` | Delete a task |

## 🔑 Authentication

Include your JWT token in the request headers when accessing protected routes.

```text
Authorization: Bearer YOUR_JWT_TOKEN
```

## 🧪 API Testing

All API endpoints can be tested using **Postman**.

Tested operations include:
- User Registration and Login
- JWT Authentication
- Task CRUD Operations
- Search and Filtering
- Sorting and Pagination
- Unauthorized Access Handling

## 🎯 Learning Outcomes

Through this project, I practised:

- Building RESTful APIs using Express.js
- Implementing JWT Authentication
- Secure Password Hashing
- MongoDB Database Integration
- Middleware Implementation
- User-specific Data Authorization
- Advanced API Query Operations
- Error Handling and API Testing

## 👨‍💻 Author

**Charan Teja**

GitHub: https://github.com/lcharanteja999-web

---

⭐ If you find this project useful, feel free to explore the repository!
