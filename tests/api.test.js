process.env.NODE_ENV = 'test';
process.env.JWT_SECRET = 'test-only-secret-for-jest';
process.env.JWT_EXPIRES_IN = '24h';

const request = require('supertest');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const app = require('../app');

const {
    sequelize,
    User,
    Student,
    Course,
    Task
} = require('../database/models');

let student;
let otherStudent;
let course;
let otherCourse;
let task;
let otherTask;
let admin;
let studentUser;
let adminToken;
let studentToken;
let hashedPassword;

const password = 'TestPassword123!';

function generateToken(user) {
    return jwt.sign({
        id: user.id,
        tokenVersion: user.tokenVersion
    }, process.env.JWT_SECRET, {
        algorithm: 'HS256',
        expiresIn: '24h'
    });
}

function api(method, path, token = adminToken) {
    return request(app)[method](path)
        .set('Authorization', `Bearer ${token}`);
}

beforeAll(async () => {
    hashedPassword = await bcrypt.hash(password, 4);
});

beforeEach(async () => {
    await sequelize.sync({ force: true });

    student = await Student.create({
        name: 'Daniel Rivera',
        email: 'daniel@example.com'
    });

    otherStudent = await Student.create({
        name: 'Maria Torres',
        email: 'maria@example.com'
    });

    admin = await User.create({
        username: 'admin',
        email: 'admin@example.com',
        password: hashedPassword,
        role: 'admin',
        studentId: null
    });

    studentUser = await User.create({
        username: 'daniel',
        email: 'daniel@example.com',
        password: hashedPassword,
        role: 'student',
        studentId: student.id
    });

    course = await Course.create({
        name: 'Backend Development',
        courseCode: 'CS301',
        studentId: student.id
    });

    otherCourse = await Course.create({
        name: 'Marketing Strategy',
        courseCode: 'BUS310',
        studentId: otherStudent.id
    });

    task = await Task.create({
        title: 'Final REST API Project',
        description: 'Complete the backend API',
        dueDate: '2026-12-20',
        status: 'pending',
        priority: 'high',
        courseId: course.id
    });

    otherTask = await Task.create({
        title: 'Marketing Assignment',
        description: 'Complete marketing research',
        dueDate: '2026-12-21',
        status: 'completed',
        priority: 'low',
        courseId: otherCourse.id
    });

    adminToken = generateToken(admin);
    studentToken = generateToken(studentUser);
});

afterAll(async () => {
    await sequelize.close();
});

// ==========================================
// STUDENTS API - 7 TESTS
// ==========================================

describe('Students API', () => {

    test('Create a student', async () => {
        const res = await api('post', '/api/students')
            .send({
                name: 'James Miller',
                email: 'james@example.com'
            });

        expect(res.statusCode).toBe(201);
        expect(res.body.name).toBe('James Miller');
    });

    test('Get all students', async () => {
        const res = await api('get', '/api/students');

        expect(res.statusCode).toBe(200);
        expect(res.body.length).toBe(2);
    });

    test('Get student by ID', async () => {
        const res = await api(
            'get',
            `/api/students/${student.id}`
        );

        expect(res.statusCode).toBe(200);
        expect(res.body.id).toBe(student.id);
    });

    test('Update a student', async () => {
        const res = await api(
            'put',
            `/api/students/${student.id}`
        ).send({
            name: 'Daniel Smith'
        });

        expect(res.statusCode).toBe(200);
        expect(res.body.name).toBe('Daniel Smith');
    });

    test('Delete a student', async () => {
        const res = await api(
            'delete',
            `/api/students/${student.id}`
        );

        expect(res.statusCode).toBe(200);
        expect(await Student.findByPk(student.id)).toBeNull();
    });

    test('Reject invalid email', async () => {
        const res = await api('post', '/api/students')
            .send({
                name: 'Test Student',
                email: 'invalid-email'
            });

        expect(res.statusCode).toBe(400);
    });

    test('Student not found', async () => {
        const res = await api('get', '/api/students/999');

        expect(res.statusCode).toBe(404);
    });
});

// ==========================================
// COURSES API - 7 TESTS
// ==========================================

describe('Courses API', () => {

    test('Create a course', async () => {
        const res = await api('post', '/api/courses')
            .send({
                name: 'Cybersecurity',
                courseCode: 'CYB302',
                studentId: student.id
            });

        expect(res.statusCode).toBe(201);
        expect(res.body.name).toBe('Cybersecurity');
    });

    test('Get all courses', async () => {
        const res = await api('get', '/api/courses');

        expect(res.statusCode).toBe(200);
        expect(res.body.length).toBe(2);
    });

    test('Get course by ID', async () => {
        const res = await api(
            'get',
            `/api/courses/${course.id}`
        );

        expect(res.statusCode).toBe(200);
        expect(res.body.id).toBe(course.id);
    });

    test('Update a course', async () => {
        const res = await api(
            'put',
            `/api/courses/${course.id}`
        ).send({
            name: 'Advanced Backend'
        });

        expect(res.statusCode).toBe(200);
        expect(res.body.name).toBe('Advanced Backend');
    });

    test('Delete a course', async () => {
        const res = await api(
            'delete',
            `/api/courses/${course.id}`
        );

        expect(res.statusCode).toBe(200);
        expect(await Course.findByPk(course.id)).toBeNull();
    });

    test('Reject invalid student ID', async () => {
        const res = await api('post', '/api/courses')
            .send({
                name: 'Programming',
                courseCode: 'CS101',
                studentId: 999
            });

        expect(res.statusCode).toBe(400);
    });

    test('Course not found', async () => {
        const res = await api('get', '/api/courses/999');

        expect(res.statusCode).toBe(404);
    });
});

// ==========================================
// TASKS API - 7 TESTS
// ==========================================

describe('Tasks API', () => {

    test('Create a task', async () => {
        const res = await api('post', '/api/tasks')
            .send({
                title: 'Database Assignment',
                dueDate: '2026-12-22',
                courseId: course.id
            });

        expect(res.statusCode).toBe(201);
        expect(res.body.title).toBe('Database Assignment');
    });

    test('Get all tasks', async () => {
        const res = await api('get', '/api/tasks');

        expect(res.statusCode).toBe(200);
        expect(res.body.length).toBe(2);
    });

    test('Get task by ID', async () => {
        const res = await api(
            'get',
            `/api/tasks/${task.id}`
        );

        expect(res.statusCode).toBe(200);
        expect(res.body.id).toBe(task.id);
    });

    test('Update task status', async () => {
        const res = await api(
            'put',
            `/api/tasks/${task.id}`
        ).send({
            status: 'completed'
        });

        expect(res.statusCode).toBe(200);
        expect(res.body.status).toBe('completed');
    });

    test('Delete a task', async () => {
        const res = await api(
            'delete',
            `/api/tasks/${task.id}`
        );

        expect(res.statusCode).toBe(200);
        expect(await Task.findByPk(task.id)).toBeNull();
    });

    test('Reject invalid course ID', async () => {
        const res = await api('post', '/api/tasks')
            .send({
                title: 'Invalid Task',
                dueDate: '2026-12-20',
                courseId: 999
            });

        expect(res.statusCode).toBe(400);
    });

    test('Task not found', async () => {
        const res = await api('get', '/api/tasks/999');

        expect(res.statusCode).toBe(404);
    });
});

// ==========================================
// AUTHENTICATION - 8 TESTS
// ==========================================

describe('Authentication API', () => {

    test('Register a new user with a hashed password', async () => {
        const res = await request(app)
            .post('/api/auth/register')
            .send({
                username: 'newstudent',
                email: 'newstudent@example.com',
                password,
                name: 'New Student',
                role: 'admin'
            });

        expect(res.statusCode).toBe(201);
        expect(res.body.user.role).toBe('student');
        expect(res.body.user.password).toBeUndefined();

        const user = await User.findOne({
            where: { email: 'newstudent@example.com' }
        });

        expect(user.password).not.toBe(password);
        expect(await bcrypt.compare(password, user.password))
            .toBe(true);
    });

    test('Reject duplicate email', async () => {
        const res = await request(app)
            .post('/api/auth/register')
            .send({
                username: 'duplicate',
                email: 'daniel@example.com',
                password,
                name: 'Duplicate Student'
            });

        expect(res.statusCode).toBe(409);
    });

    test('Reject weak password', async () => {
        const res = await request(app)
            .post('/api/auth/register')
            .send({
                username: 'weakpassword',
                email: 'weak@example.com',
                password: '123',
                name: 'Weak Password'
            });

        expect(res.statusCode).toBe(400);
    });

    test('Login successfully and return JWT', async () => {
        const res = await request(app)
            .post('/api/auth/login')
            .send({
                email: 'daniel@example.com',
                password
            });

        expect(res.statusCode).toBe(200);
        expect(res.body.token).toBeDefined();
        expect(res.body.user.role).toBe('student');
        expect(res.body.user.password).toBeUndefined();

        const decoded = jwt.verify(
            res.body.token,
            process.env.JWT_SECRET
        );

        expect(decoded.id).toBe(studentUser.id);
    });

    test('Reject incorrect password', async () => {
        const res = await request(app)
            .post('/api/auth/login')
            .send({
                email: 'daniel@example.com',
                password: 'WrongPassword'
            });

        expect(res.statusCode).toBe(401);
    });

    test('Get authenticated user profile', async () => {
        const res = await api(
            'get',
            '/api/auth/me',
            studentToken
        );

        expect(res.statusCode).toBe(200);
        expect(res.body.username).toBe('daniel');
        expect(res.body.role).toBe('student');
    });

    test('Reject invalid JWT', async () => {
        const res = await api(
            'get',
            '/api/auth/me',
            'invalid-token'
        );

        expect(res.statusCode).toBe(401);
    });

    test('Logout and invalidate JWT', async () => {
        const logout = await api(
            'post',
            '/api/auth/logout',
            studentToken
        );

        expect(logout.statusCode).toBe(200);

        const profile = await api(
            'get',
            '/api/auth/me',
            studentToken
        );

        expect(profile.statusCode).toBe(401);
    });
});

// ==========================================
// RBAC AND OWNERSHIP - 10 TESTS
// ==========================================

describe('Role-Based Authorization and Ownership', () => {

    test('Reject unauthenticated access', async () => {
        for (const path of [
            '/api/students',
            '/api/courses',
            '/api/tasks'
        ]) {
            const res = await request(app).get(path);
            expect(res.statusCode).toBe(401);
        }
    });

    test('Student can only list their own profile', async () => {
        const res = await api(
            'get',
            '/api/students',
            studentToken
        );

        expect(res.statusCode).toBe(200);
        expect(res.body.length).toBe(1);
        expect(res.body[0].id).toBe(student.id);
    });

    test('Student cannot access another student', async () => {
        const res = await api(
            'get',
            `/api/students/${otherStudent.id}`,
            studentToken
        );

        expect(res.statusCode).toBe(403);
    });

    test('Student cannot create or delete student profiles', async () => {
        const create = await api(
            'post',
            '/api/students',
            studentToken
        ).send({
            name: 'Unauthorized Student',
            email: 'unauthorized@example.com'
        });

        expect(create.statusCode).toBe(403);

        const remove = await api(
            'delete',
            `/api/students/${student.id}`,
            studentToken
        );

        expect(remove.statusCode).toBe(403);
    });

    test('Student can manage their own courses', async () => {
        const res = await api(
            'get',
            '/api/courses',
            studentToken
        );

        expect(res.statusCode).toBe(200);
        expect(res.body.length).toBe(1);
        expect(res.body[0].studentId).toBe(student.id);

        const create = await api(
            'post',
            '/api/courses',
            studentToken
        ).send({
            name: 'Data Structures',
            courseCode: 'CS205',
            studentId: student.id
        });

        expect(create.statusCode).toBe(201);
    });

    test('Student cannot access or modify another course', async () => {
        const path = `/api/courses/${otherCourse.id}`;

        const read = await api('get', path, studentToken);
        expect(read.statusCode).toBe(403);

        const update = await api(
            'put',
            path,
            studentToken
        ).send({ name: 'Unauthorized Update' });

        expect(update.statusCode).toBe(403);

        const remove = await api('delete', path, studentToken);
        expect(remove.statusCode).toBe(403);
    });

    test('Student cannot assign courses to another student', async () => {
        const create = await api(
            'post',
            '/api/courses',
            studentToken
        ).send({
            name: 'Unauthorized Course',
            courseCode: 'CS999',
            studentId: otherStudent.id
        });

        expect(create.statusCode).toBe(403);

        const update = await api(
            'put',
            `/api/courses/${course.id}`,
            studentToken
        ).send({
            studentId: otherStudent.id
        });

        expect(update.statusCode).toBe(403);
    });

    test('Student can manage their own tasks', async () => {
        const res = await api(
            'get',
            '/api/tasks',
            studentToken
        );

        expect(res.statusCode).toBe(200);
        expect(res.body.length).toBe(1);
        expect(res.body[0].id).toBe(task.id);

        const update = await api(
            'put',
            `/api/tasks/${task.id}`,
            studentToken
        ).send({
            status: 'completed'
        });

        expect(update.statusCode).toBe(200);
        expect(update.body.status).toBe('completed');
    });

    test('Student cannot access or modify another task', async () => {
        const path = `/api/tasks/${otherTask.id}`;

        const read = await api('get', path, studentToken);
        expect(read.statusCode).toBe(403);

        const update = await api(
            'put',
            path,
            studentToken
        ).send({ status: 'pending' });

        expect(update.statusCode).toBe(403);

        const remove = await api('delete', path, studentToken);
        expect(remove.statusCode).toBe(403);
    });

    test('Student cannot assign tasks to another course', async () => {
        const create = await api(
            'post',
            '/api/tasks',
            studentToken
        ).send({
            title: 'Unauthorized Task',
            dueDate: '2026-12-22',
            courseId: otherCourse.id
        });

        expect(create.statusCode).toBe(403);

        const update = await api(
            'put',
            `/api/tasks/${task.id}`,
            studentToken
        ).send({
            courseId: otherCourse.id
        });

        expect(update.statusCode).toBe(403);
    });
});

// ==========================================
// ADVANCED FILTERS - 6 TESTS
// ==========================================

describe('Advanced Task Filters', () => {

    test('Filter tasks by priority', async () => {
        const res = await api(
            'get',
            '/api/tasks?priority=high'
        );

        expect(res.statusCode).toBe(200);
        expect(res.body.length).toBe(1);
        expect(res.body[0].priority).toBe('high');
    });

    test('Filter tasks by status', async () => {
        const res = await api(
            'get',
            '/api/tasks?status=completed'
        );

        expect(res.statusCode).toBe(200);
        expect(res.body.length).toBe(1);
        expect(res.body[0].status).toBe('completed');
    });

    test('Filter tasks by course', async () => {
        const res = await api(
            'get',
            `/api/tasks?courseId=${course.id}`
        );

        expect(res.statusCode).toBe(200);
        expect(res.body.length).toBe(1);
        expect(res.body[0].courseId).toBe(course.id);
    });

    test('Search tasks by title', async () => {
        const res = await api(
            'get',
            '/api/tasks?search=API'
        );

        expect(res.statusCode).toBe(200);
        expect(res.body.length).toBe(1);
        expect(res.body[0].title).toContain('API');
    });

    test('Combine filters and preserve ownership', async () => {
        const res = await api(
            'get',
            '/api/tasks?status=pending&priority=high',
            studentToken
        );

        expect(res.statusCode).toBe(200);
        expect(res.body.length).toBe(1);
        expect(res.body[0].id).toBe(task.id);

        const forbidden = await api(
            'get',
            `/api/tasks?courseId=${otherCourse.id}`,
            studentToken
        );

        expect(forbidden.statusCode).toBe(200);
        expect(forbidden.body.length).toBe(0);
    });

    test('Reject invalid filter parameters', async () => {
        for (const query of [
            'priority=urgent',
            'status=invalid',
            'courseId=abc'
        ]) {
            const res = await api(
                'get',
                `/api/tasks?${query}`
            );

            expect(res.statusCode).toBe(400);
        }
    });
});