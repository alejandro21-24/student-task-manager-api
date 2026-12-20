const express = require('express');
const { Course, Student, Task } = require('../database/models');

const requireAuth = require('../middleware/auth');
const authorize = require('../middleware/authorize');
const { canAccessStudent } = require('../middleware/ownership');

const router = express.Router();

router.use(requireAuth);
router.use(authorize('student', 'admin'));

// GET all accessible courses
router.get('/', async (req, res, next) => {
    try {
        const where = req.user.role === 'admin'
            ? {}
            : { studentId: req.user.studentId };

        const courses = await Course.findAll({
            where,
            include: [Student, Task]
        });

        res.status(200).json(courses);
    } catch (error) {
        next(error);
    }
});

// GET course by ID
router.get('/:id', async (req, res, next) => {
    try {
        const course = await Course.findByPk(req.params.id, {
            include: [Student, Task]
        });

        if (!course) {
            return res.status(404).json({
                error: 'Course not found'
            });
        }

        if (!canAccessStudent(req.user, course.studentId)) {
            return res.status(403).json({
                error: 'Access denied'
            });
        }

        res.status(200).json(course);
    } catch (error) {
        next(error);
    }
});

// POST create course
router.post('/', async (req, res, next) => {
    try {
        const { name, courseCode, studentId } = req.body;

        if (!canAccessStudent(req.user, studentId)) {
            return res.status(403).json({
                error: 'Access denied'
            });
        }

        const student = await Student.findByPk(studentId);

        if (!student) {
            return res.status(400).json({
                error: 'Invalid student ID'
            });
        }

        const course = await Course.create({
            name,
            courseCode,
            studentId
        });

        res.status(201).json(course);
    } catch (error) {
        next(error);
    }
});

// PUT update course
router.put('/:id', async (req, res, next) => {
    try {
        const course = await Course.findByPk(req.params.id);

        if (!course) {
            return res.status(404).json({
                error: 'Course not found'
            });
        }

        if (!canAccessStudent(req.user, course.studentId)) {
            return res.status(403).json({
                error: 'Access denied'
            });
        }

        const { name, courseCode, studentId } = req.body;

        if (studentId !== undefined) {
            if (!canAccessStudent(req.user, studentId)) {
                return res.status(403).json({
                    error: 'Access denied'
                });
            }

            const student = await Student.findByPk(studentId);

            if (!student) {
                return res.status(400).json({
                    error: 'Invalid student ID'
                });
            }
        }

        await course.update({
            name,
            courseCode,
            studentId
        });

        res.status(200).json(course);
    } catch (error) {
        next(error);
    }
});

// DELETE course
router.delete('/:id', async (req, res, next) => {
    try {
        const course = await Course.findByPk(req.params.id);

        if (!course) {
            return res.status(404).json({
                error: 'Course not found'
            });
        }

        if (!canAccessStudent(req.user, course.studentId)) {
            return res.status(403).json({
                error: 'Access denied'
            });
        }

        await course.destroy();

        res.status(200).json({
            message: 'Course deleted successfully'
        });
    } catch (error) {
        next(error);
    }
});

module.exports = router;