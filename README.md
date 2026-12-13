# Student Task Manager API

## Project Overview

The Student Task Manager API is a RESTful backend application designed to help students organize their courses, assignments, deadlines, and academic progress.

The application allows users to create, retrieve, update, and delete students, courses, and tasks through a structured API. It uses a relational database to maintain organized and consistent academic information.

This project was developed as the Minimum Viable Product (MVP) for the Application Development I: Backend final project.

## Technologies Used

- Node.js
- Express.js
- SQLite
- Sequelize ORM
- JavaScript
- Jest
- Supertest
- Postman
- Nodemon
- Dotenv
- Git and GitHub

## Features

- Full CRUD operations for three resources.
- 15 RESTful API endpoints.
- Relational database with foreign keys.
- Input validation.
- Centralized error handling.
- HTTP request logging.
- Appropriate HTTP status codes.
- Database setup and seed scripts.
- 21 automated API tests.
- Separate in-memory database for testing.

## Database Structure

The application contains three related database tables.

### Students

- id: Primary key
- name: Student name
- email: Unique student email

### Courses

- id: Primary key
- name: Course name
- courseCode: Course identification code
- studentId: Foreign key referencing Students

### Tasks

- id: Primary key
- title: Task title
- description: Task description
- dueDate: Assignment deadline
- status: pending, in-progress, or completed
- priority: low, medium, or high
- courseId: Foreign key referencing Courses

### Relationships

- One student can have multiple courses.
- Each course belongs to one student.
- One course can have multiple tasks.
- Each task belongs to one course.
- Cascade deletion maintains database consistency.

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/alejandro21-24/student-task-manager-api.git
cd student-task-manager-api
```

### 2. Install dependencies

```bash
npm ci
```

### 3. Configure environment variables

Create a .env file using .env.example as a reference.

```env
PORT=3000
DB_STORAGE=studyflow.db
NODE_ENV=development
```

### 4. Initialize the database

```bash
npm run setup
```

### 5. Populate the database

```bash
npm run seed
```

The seed script creates:

- 3 students
- 5 courses
- 6 tasks

Warning: The seed script resets existing database records.
Use it only in a development environment.

### 6. Start the application

```bash
npm start
```

The API will be available at:

http://localhost:3000

For development mode with automatic restarts:

```bash
npm run dev
```

## API Endpoints

Base URL: http://localhost:3000

### Students

| Method | Endpoint | Description | Success Status |
|---|---|---|---|
| GET | /api/students | Get all students | 200 |
| GET | /api/students/:id | Get student by ID | 200 |
| POST | /api/students | Create student | 201 |
| PUT | /api/students/:id | Update student | 200 |
| DELETE | /api/students/:id | Delete student | 200 |

Example POST request:

```json
{
    "name": "Carlos Rodriguez",
    "email": "carlos@example.com"
}
```

Example PUT request:

```json
{
    "name": "Carlos Rivera"
}
```

### Courses

| Method | Endpoint | Description | Success Status |
|---|---|---|---|
| GET | /api/courses | Get all courses | 200 |
| GET | /api/courses/:id | Get course by ID | 200 |
| POST | /api/courses | Create course | 201 |
| PUT | /api/courses/:id | Update course | 200 |
| DELETE | /api/courses/:id | Delete course | 200 |

Example POST request:

```json
{
    "name": "Web Development",
    "courseCode": "CS401",
    "studentId": 1
}
```

Example PUT request:

```json
{
    "name": "Advanced Web Development"
}
```

### Tasks

| Method | Endpoint | Description | Success Status |
|---|---|---|---|
| GET | /api/tasks | Get all tasks | 200 |
| GET | /api/tasks/:id | Get task by ID | 200 |
| POST | /api/tasks | Create task | 201 |
| PUT | /api/tasks/:id | Update task | 200 |
| DELETE | /api/tasks/:id | Delete task | 200 |

Example POST request:

```json
{
    "title": "Complete Final Project",
    "description": "Finish the Student Task Manager API",
    "dueDate": "2026-12-20",
    "status": "pending",
    "priority": "high",
    "courseId": 1
}
```

Example PUT request:

```json
{
    "status": "completed"
}
```

## Request Parameters

The :id parameter represents the unique numerical identifier
of a student, course, or task.

POST and PUT requests accept JSON request bodies.

Required fields for creating resources:

- Students: name and email.
- Courses: name, courseCode, and studentId.
- Tasks: title, dueDate, and courseId.

Task status defaults to pending.
Task priority defaults to medium.
Task description is optional.

The studentId and courseId values must reference existing
database records.

## Response Format

All API responses use JSON.

GET collection endpoints return arrays of records.
GET by ID, POST, and PUT endpoints return individual records.
DELETE endpoints return confirmation messages.

Example successful student response
(additional timestamp fields may be included):

```json
{
    "id": 1,
    "name": "Daniel Rivera",
    "email": "daniel@example.com"
}
```

Example successful deletion:

```json
{
    "message": "Student deleted successfully"
}
```

Example error response:

```json
{
    "error": "Student not found"
}
```

## HTTP Status Codes

| Status Code | Description |
|---|---|
| 200 | Successful request |
| 201 | Resource successfully created |
| 400 | Invalid request or validation error |
| 404 | Resource or endpoint not found |
| 409 | Duplicate record conflict |
| 500 | Internal server error |

## Middleware

The application includes middleware for:

- Parsing JSON request bodies.
- Logging incoming HTTP requests.
- Handling validation errors.
- Handling duplicate records.
- Handling invalid database relationships.
- Returning consistent JSON error responses.

## Automated Testing

The project uses Jest and Supertest to verify API
functionality.

Run the automated tests using:

```bash
npm test
```

The test suite contains 21 tests.

| Resource | Tests |
|---|---|
| Students API | 7 |
| Courses API | 7 |
| Tasks API | 7 |
| Total | 21 |

The tests cover CRUD operations, invalid input,
invalid foreign keys, and missing resources.

An isolated in-memory SQLite database is used during
testing to protect the development database.

## Manual Testing

Postman is used to manually test the REST API endpoints,
including successful requests and error responses.

The Postman collection contains requests for Students,
Courses, Tasks, and error handling.

## Project Structure

```text
student-task-manager-api/
├── database/
│   ├── models/
│   │   ├── Student.js
│   │   ├── Course.js
│   │   ├── Task.js
│   │   └── index.js
│   ├── connection.js
│   ├── setup.js
│   └── seed.js
├── middleware/
│   ├── logger.js
│   └── errorHandler.js
├── routes/
│   ├── students.js
│   ├── courses.js
│   └── tasks.js
├── tests/
│   └── api.test.js
├── app.js
├── server.js
├── .env.example
├── .gitignore
├── package.json
├── package-lock.json
└── README.md
```

## Security and Known Limitations

Environment variables are used to manage application
configuration. Local database files and the .env file
are excluded from version control.

An npm security audit was performed, followed by
npm audit fix.

The latest audit reported 22 dependency vulnerabilities,
including three in production dependencies. The remaining
production findings involve indirect dependencies associated
with SQLite and Sequelize.

Forced dependency changes were avoided because they could
introduce compatibility issues. These findings require
further remediation before production deployment.

This MVP does not yet include authentication or authorization
and should not be exposed publicly as a production service.

## Future Improvements

- User registration and authentication.
- JWT-based authentication.
- Role-based access control.
- Task filtering and sorting.
- Improved dependency security.
- Cloud deployment.
- Frontend integration.

## Postman Documentation

The complete API documentation, including example requests
and responses, is available at:

https://documenter.getpostman.com/view/60134136/2sBYPy2BRw

## Author

Alejandro Quiles

Application Development I: Backend

Final Project - Part 1: Minimum Viable Product