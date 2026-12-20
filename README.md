# Student Task Manager API

## Project Overview

The Student Task Manager API is a RESTful backend application designed to help students manage their courses, assignments, deadlines, and academic progress. The application provides secure authentication, role-based authorization, relational database management, and advanced task filtering.

## Technologies Used

- Node.js
- Express.js
- SQLite
- Sequelize ORM
- JSON Web Tokens (JWT)
- bcrypt
- Jest
- Supertest
- Postman
- Git and GitHub
- Render (deployment platform)

## Features

- Complete CRUD operations for students, courses, and tasks.
- Secure user registration and login.
- Password hashing using bcrypt.
- JWT-based authentication.
- Token invalidation through logout.
- Role-based access control.
- Resource ownership verification.
- Advanced task filtering and searching.
- Centralized error handling.
- Request logging.
- 45 passing automated tests.

## Installation

Clone the repository:

```bash
git clone https://github.com/alejandro21-24/student-task-manager-api.git
cd student-task-manager-api
npm install
```

Create a `.env` file with the following environment variables:

```env
PORT=3000
JWT_SECRET=your_secure_random_secret
JWT_EXPIRES_IN=24h
DB_STORAGE=studyflow.db
```

Start the application:

```bash
npm start
```

Local API URL:

http://localhost:3000

## Database Structure

The application uses four relational database tables:

- Users: authentication credentials, roles, and token versions.
- Students: student profiles and academic information.
- Courses: courses associated with individual students.
- Tasks: assignments associated with courses.

Database relationships:

- Student to User: one-to-one.
- Student to Courses: one-to-many.
- Course to Tasks: one-to-many.

## Authentication Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | /api/auth/register | Register a student account |
| POST | /api/auth/login | Authenticate and receive JWT |
| GET | /api/auth/me | Retrieve authenticated profile |
| POST | /api/auth/logout | Invalidate existing tokens |

### Registration Example

```json
{
  "username": "student123",
  "email": "student@example.com",
  "password": "ExamplePassword123!",
  "name": "Example Student"
}
```

### Login Example

```json
{
  "email": "student@example.com",
  "password": "ExamplePassword123!"
}
```

Protected endpoints require the following authorization header:

```text
Authorization: Bearer YOUR_JWT_TOKEN
```

## Role-Based Authorization

### Student

- View and update their own student profile.
- Create, view, update, and delete their own courses.
- Create, view, update, and delete their own tasks.
- Search and filter their own tasks.
- Cannot access resources belonging to other students.

### Administrator

- View and manage all student profiles.
- Create, update, and delete student profiles.
- Manage all courses and tasks.
- Access all academic resources.

Public registration automatically assigns the student role.

## REST API Endpoints

### Students

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/students | Retrieve accessible students |
| GET | /api/students/:id | Retrieve student by ID |
| POST | /api/students | Create student (admin only) |
| PUT | /api/students/:id | Update student |
| DELETE | /api/students/:id | Delete student (admin only) |

### Courses

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/courses | Retrieve accessible courses |
| GET | /api/courses/:id | Retrieve course by ID |
| POST | /api/courses | Create course |
| PUT | /api/courses/:id | Update course |
| DELETE | /api/courses/:id | Delete course |

### Tasks

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/tasks | Retrieve accessible tasks |
| GET | /api/tasks/:id | Retrieve task by ID |
| POST | /api/tasks | Create task |
| PUT | /api/tasks/:id | Update task |
| DELETE | /api/tasks/:id | Delete task |

## Advanced Filtering

The tasks endpoint supports filtering by status, priority, course ID, and title.

Examples:

```text
GET /api/tasks?priority=high
GET /api/tasks?status=pending
GET /api/tasks?courseId=1
GET /api/tasks?search=API
GET /api/tasks?status=pending&priority=high
```

All filters respect resource ownership and authorization rules.

## HTTP Status Codes

| Code | Description |
|---|---|
| 200 | Successful request |
| 201 | Resource created |
| 400 | Invalid request |
| 401 | Authentication required or invalid token |
| 403 | Insufficient permissions |
| 404 | Resource not found |
| 409 | Duplicate resource |
| 500 | Internal server error |

## Automated Testing

Run the test suite:

```bash
npm test
```

Test results:

| Category | Passed |
|---|---:|
| Students API | 7 |
| Courses API | 7 |
| Tasks API | 7 |
| Authentication | 8 |
| RBAC and Ownership | 10 |
| Advanced Filters | 6 |
| Total | 45 |

All 45 automated tests passed successfully during local testing. Tests use an isolated SQLite database.

## API Documentation

Postman Documentation:

https://documenter.getpostman.com/view/60134136/2sBYPy2BRw

## Deployment

The Student Task Manager API is deployed on Render.

Production URL: https://student-task-manager-api-yjla.onrender.com

The application uses environment variables for secure JWT authentication and SQLite for relational database management.

The free Render instance uses ephemeral storage, which means database records may be lost during restarts or redeployments.

## Security

The application implements password hashing, JWT verification, token invalidation, role-based authorization, resource ownership checks, and environment variables for sensitive credentials.

## Conclusion

The Student Task Manager API demonstrates backend development fundamentals, secure authentication and authorization, relational database management, RESTful architecture, and automated software testing.