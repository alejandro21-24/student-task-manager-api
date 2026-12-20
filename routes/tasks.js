const express = require('express');
const { Op } = require('sequelize');
const { Task, Course } = require('../database/models');

const requireAuth = require('../middleware/auth');
const authorize = require('../middleware/authorize');
const { canAccessStudent } = require('../middleware/ownership');

const router = express.Router();

// Authentication and role-based authorization
router.use(requireAuth);
router.use(authorize('student', 'admin'));

// GET all accessible tasks with advanced filters
router.get('/', async (req, res, next) => {
    try {
        const { status, priority, courseId, search } = req.query;

        const where = {};

        if (status !== undefined) {
            if (!['pending', 'in-progress', 'completed'].includes(status)) {
                return res.status(400).json({
                    error: 'Invalid status'
                });
            }

            where.status = status;
        }

        if (priority !== undefined) {
            if (!['low', 'medium', 'high'].includes(priority)) {
                return res.status(400).json({
                    error: 'Invalid priority'
                });
            }

            where.priority = priority;
        }

        if (courseId !== undefined) {
            if (typeof courseId !== 'string' ||
                !/^[1-9]\d*$/.test(courseId) ||
                !Number.isSafeInteger(Number(courseId))) {
                return res.status(400).json({
                    error: 'Invalid course ID'
                });
            }

            where.courseId = Number(courseId);
        }

        if (search !== undefined) {
            if (typeof search !== 'string') {
                return res.status(400).json({
                    error: 'Invalid search'
                });
            }

            where.title = {
                [Op.like]: `%${search}%`
            };
        }

        if (req.user.role === 'student' &&
            req.user.studentId == null) {
            return res.status(403).json({
                error: 'Access denied'
            });
        }

        const courseFilter = req.user.role === 'admin'
            ? {}
            : { studentId: req.user.studentId };

        const tasks = await Task.findAll({
            where,
            include: [{
                model: Course,
                where: courseFilter,
                required: true
            }],
            order: [['dueDate', 'ASC']]
        });

        res.status(200).json(tasks);
    } catch (error) {
        next(error);
    }
});

// GET task by ID
router.get('/:id', async (req, res, next) => {
    try {
        const task = await Task.findByPk(req.params.id, {
            include: Course
        });

        if (!task) {
            return res.status(404).json({
                error: 'Task not found'
            });
        }

        const course = await Course.findByPk(task.courseId);

        if (!course ||
            !canAccessStudent(req.user, course.studentId)) {
            return res.status(403).json({
                error: 'Access denied'
            });
        }

        res.status(200).json(task);
    } catch (error) {
        next(error);
    }
});

// POST create task
router.post('/', async (req, res, next) => {
    try {
        const {
            title,
            description,
            dueDate,
            status,
            priority,
            courseId
        } = req.body;

        const course = await Course.findByPk(courseId);

        if (!course) {
            return res.status(400).json({
                error: 'Invalid course ID'
            });
        }

        if (!canAccessStudent(req.user, course.studentId)) {
            return res.status(403).json({
                error: 'Access denied'
            });
        }

        const task = await Task.create({
            title,
            description,
            dueDate,
            status,
            priority,
            courseId
        });

        res.status(201).json(task);
    } catch (error) {
        next(error);
    }
});

// PUT update task
router.put('/:id', async (req, res, next) => {
    try {
        const task = await Task.findByPk(req.params.id);

        if (!task) {
            return res.status(404).json({
                error: 'Task not found'
            });
        }

        const currentCourse = await Course.findByPk(task.courseId);

        if (!currentCourse ||
            !canAccessStudent(req.user, currentCourse.studentId)) {
            return res.status(403).json({
                error: 'Access denied'
            });
        }

        const {
            title,
            description,
            dueDate,
            status,
            priority,
            courseId
        } = req.body;

        if (courseId !== undefined) {
            const course = await Course.findByPk(courseId);

            if (!course) {
                return res.status(400).json({
                    error: 'Invalid course ID'
                });
            }

            if (!canAccessStudent(req.user, course.studentId)) {
                return res.status(403).json({
                    error: 'Access denied'
                });
            }
        }

        await task.update({
            title,
            description,
            dueDate,
            status,
            priority,
            courseId
        });

        res.status(200).json(task);
    } catch (error) {
        next(error);
    }
});

// DELETE task
router.delete('/:id', async (req, res, next) => {
    try {
        const task = await Task.findByPk(req.params.id);

        if (!task) {
            return res.status(404).json({
                error: 'Task not found'
            });
        }

        const course = await Course.findByPk(task.courseId);

        if (!course ||
            !canAccessStudent(req.user, course.studentId)) {
            return res.status(403).json({
                error: 'Access denied'
            });
        }

        await task.destroy();

        res.status(200).json({
            message: 'Task deleted successfully'
        });
    } catch (error) {
        next(error);
    }
});

module.exports = router;