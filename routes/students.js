const express = require('express');
const { Student, Course } = require('../database/models');

const requireAuth = require('../middleware/auth');
const authorize = require('../middleware/authorize');
const { canAccessStudent } = require('../middleware/ownership');

const router = express.Router();

// Require authentication for all student endpoints
router.use(requireAuth);
router.use(authorize('student', 'admin'));

// GET students
router.get('/', async (req, res, next) => {
    try {
        const where = req.user.role === 'admin'
            ? {}
            : { id: req.user.studentId };

        const students = await Student.findAll({
            where,
            include: Course
        });

        res.status(200).json(students);
    } catch (error) {
        next(error);
    }
});

// GET student by ID
router.get('/:id', async (req, res, next) => {
    try {
        if (!canAccessStudent(req.user, req.params.id)) {
            return res.status(403).json({
                error: 'Access denied'
            });
        }

        const student = await Student.findByPk(req.params.id, {
            include: Course
        });

        if (!student) {
            return res.status(404).json({
                error: 'Student not found'
            });
        }

        res.status(200).json(student);
    } catch (error) {
        next(error);
    }
});

// POST create student - Admin only
router.post('/', authorize('admin'), async (req, res, next) => {
    try {
        const { name, email } = req.body;

        const student = await Student.create({
            name,
            email
        });

        res.status(201).json(student);
    } catch (error) {
        next(error);
    }
});

// PUT update student
router.put('/:id', async (req, res, next) => {
    try {
        if (!canAccessStudent(req.user, req.params.id)) {
            return res.status(403).json({
                error: 'Access denied'
            });
        }

        const student = await Student.findByPk(req.params.id);

        if (!student) {
            return res.status(404).json({
                error: 'Student not found'
            });
        }

        const { name, email } = req.body;

        if (req.user.role === 'admin') {
            await student.update({ name, email });
        } else {
            await student.update({ name });
        }

        res.status(200).json(student);
    } catch (error) {
        next(error);
    }
});

// DELETE student - Admin only
router.delete('/:id', authorize('admin'), async (req, res, next) => {
    try {
        const student = await Student.findByPk(req.params.id);

        if (!student) {
            return res.status(404).json({
                error: 'Student not found'
            });
        }

        await student.destroy();

        res.status(200).json({
            message: 'Student deleted successfully'
        });
    } catch (error) {
        next(error);
    }
});

module.exports = router;