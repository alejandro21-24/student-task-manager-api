const express = require('express');
const { Task, Course } = require('../database/models');

const router = express.Router();

// GET all tasks
router.get('/', async (req, res, next) => {
    try {
        const tasks = await Task.findAll({
            include: Course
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

        await task.destroy();

        res.status(200).json({
            message: 'Task deleted successfully'
        });
    } catch (error) {
        next(error);
    }
});

module.exports = router;