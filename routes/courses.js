const express = require('express');
const { Course, Student, Task } = require('../database/models');

const router = express.Router();

// GET all courses
router.get('/', async (req, res, next) => {
    try {
        const courses = await Course.findAll({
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

        res.status(200).json(course);
    } catch (error) {
        next(error);
    }
});

// POST create course
router.post('/', async (req, res, next) => {
    try {
        const { name, courseCode, studentId } = req.body;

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

        const { name, courseCode, studentId } = req.body;

        if (studentId !== undefined) {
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

        await course.destroy();

        res.status(200).json({
            message: 'Course deleted successfully'
        });
    } catch (error) {
        next(error);
    }
});

module.exports = router;