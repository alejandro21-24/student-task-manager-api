process.env.NODE_ENV = 'test';

const request = require('supertest');
const app = require('../app');
const {
    sequelize,
    Student,
    Course,
    Task
} = require('../database/models');

// Reset the test database before each test.
beforeEach(async () => {
    await sequelize.sync({ force: true });
});

// Close the database connection after testing.
afterAll(async () => {
    await sequelize.close();
});

// STUDENTS API
describe('Students API', () => {

    let student;

    beforeEach(async () => {
        student = await Student.create({
            name: 'Daniel Rivera',
            email: 'daniel@example.com'
        });
    });

    test('Create a student', async () => {
        const res = await request(app)
            .post('/api/students')
            .send({
                name: 'Maria Torres',
                email: 'maria@example.com'
            });

        expect(res.statusCode).toBe(201);
        expect(res.body.name).toBe('Maria Torres');
    });

    test('Get all students', async () => {
        const res = await request(app)
            .get('/api/students');

        expect(res.statusCode).toBe(200);
        expect(res.body.length).toBe(1);
    });

    test('Get student by ID', async () => {
        const res = await request(app)
            .get(`/api/students/${student.id}`);

        expect(res.statusCode).toBe(200);
        expect(res.body.id).toBe(student.id);
    });

    test('Update a student', async () => {
        const res = await request(app)
            .put(`/api/students/${student.id}`)
            .send({ name: 'Daniel Smith' });

        expect(res.statusCode).toBe(200);
        expect(res.body.name).toBe('Daniel Smith');
    });

    test('Delete a student', async () => {
        const res = await request(app)
            .delete(`/api/students/${student.id}`);

        expect(res.statusCode).toBe(200);
        expect(await Student.findByPk(student.id)).toBeNull();
    });

    test('Reject invalid email', async () => {
        const res = await request(app)
            .post('/api/students')
            .send({
                name: 'Test Student',
                email: 'invalid-email'
            });

        expect(res.statusCode).toBe(400);
    });

    test('Student not found', async () => {
        const res = await request(app)
            .get('/api/students/999');

        expect(res.statusCode).toBe(404);
    });
});

// COURSES API
describe('Courses API', () => {

    let student;
    let course;

    beforeEach(async () => {
        student = await Student.create({
            name: 'Daniel Rivera',
            email: 'daniel@example.com'
        });

        course = await Course.create({
            name: 'Backend Development',
            courseCode: 'CS301',
            studentId: student.id
        });
    });

    test('Create a course', async () => {
        const res = await request(app)
            .post('/api/courses')
            .send({
                name: 'Cybersecurity',
                courseCode: 'CYB302',
                studentId: student.id
            });

        expect(res.statusCode).toBe(201);
        expect(res.body.name).toBe('Cybersecurity');
    });

    test('Get all courses', async () => {
        const res = await request(app)
            .get('/api/courses');

        expect(res.statusCode).toBe(200);
        expect(res.body.length).toBe(1);
    });

    test('Get course by ID', async () => {
        const res = await request(app)
            .get(`/api/courses/${course.id}`);

        expect(res.statusCode).toBe(200);
        expect(res.body.id).toBe(course.id);
    });

    test('Update a course', async () => {
        const res = await request(app)
            .put(`/api/courses/${course.id}`)
            .send({ name: 'Advanced Backend' });

        expect(res.statusCode).toBe(200);
        expect(res.body.name).toBe('Advanced Backend');
    });

    test('Delete a course', async () => {
        const res = await request(app)
            .delete(`/api/courses/${course.id}`);

        expect(res.statusCode).toBe(200);
        expect(await Course.findByPk(course.id)).toBeNull();
    });

    test('Reject invalid student ID', async () => {
        const res = await request(app)
            .post('/api/courses')
            .send({
                name: 'Programming',
                courseCode: 'CS101',
                studentId: 999
            });

        expect(res.statusCode).toBe(400);
    });

    test('Course not found', async () => {
        const res = await request(app)
            .get('/api/courses/999');

        expect(res.statusCode).toBe(404);
    });
});

// TASKS API
describe('Tasks API', () => {

    let course;
    let task;

    beforeEach(async () => {
        const student = await Student.create({
            name: 'Daniel Rivera',
            email: 'daniel@example.com'
        });

        course = await Course.create({
            name: 'Backend Development',
            courseCode: 'CS301',
            studentId: student.id
        });

        task = await Task.create({
            title: 'Final Project',
            description: 'Complete the REST API',
            dueDate: '2026-12-20',
            status: 'pending',
            priority: 'high',
            courseId: course.id
        });
    });

    test('Create a task', async () => {
        const res = await request(app)
            .post('/api/tasks')
            .send({
                title: 'Database Assignment',
                dueDate: '2026-12-21',
                courseId: course.id
            });

        expect(res.statusCode).toBe(201);
        expect(res.body.title).toBe('Database Assignment');
    });

    test('Get all tasks', async () => {
        const res = await request(app)
            .get('/api/tasks');

        expect(res.statusCode).toBe(200);
        expect(res.body.length).toBe(1);
    });

    test('Get task by ID', async () => {
        const res = await request(app)
            .get(`/api/tasks/${task.id}`);

        expect(res.statusCode).toBe(200);
        expect(res.body.id).toBe(task.id);
    });

    test('Update task status', async () => {
        const res = await request(app)
            .put(`/api/tasks/${task.id}`)
            .send({ status: 'completed' });

        expect(res.statusCode).toBe(200);
        expect(res.body.status).toBe('completed');
    });

    test('Delete a task', async () => {
        const res = await request(app)
            .delete(`/api/tasks/${task.id}`);

        expect(res.statusCode).toBe(200);
        expect(await Task.findByPk(task.id)).toBeNull();
    });

    test('Reject invalid course ID', async () => {
        const res = await request(app)
            .post('/api/tasks')
            .send({
                title: 'Invalid Task',
                dueDate: '2026-12-20',
                courseId: 999
            });

        expect(res.statusCode).toBe(400);
    });

    test('Task not found', async () => {
        const res = await request(app)
            .get('/api/tasks/999');

        expect(res.statusCode).toBe(404);
    });
});