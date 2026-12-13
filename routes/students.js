const express = require('express');
const { Student, Course } = require('../database/models');

const router = express.Router();

// GET all students
router.get('/', async (req, res, next) => {
    try {
        const students = await Student.findAll({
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

// POST create student
router.post('/', async (req, res, next) => {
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
        const student = await Student.findByPk(req.params.id);

        if (!student) {
            return res.status(404).json({
                error: 'Student not found'
            });
        }

        const { name, email } = req.body;

        await student.update({ name, email });

        res.status(200).json(student);
    } catch (error) {
        next(error);
    }
});

// DELETE student
router.delete('/:id', async (req, res, next) => {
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