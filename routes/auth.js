const express = require('express');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

const {
    sequelize,
    User,
    Student
} = require('../database/models');

const requireAuth = require('../middleware/auth');

const router = express.Router();

// Register a new student account
router.post('/register', async (req, res, next) => {
    try {
        const { username, email, password, name } = req.body;

        if (![username, email, password, name].every(
            value => typeof value === 'string' && value.trim()
        )) {
            return res.status(400).json({
                error: 'Username, email, password and name are required'
            });
        }

        if (password.length < 8 || Buffer.byteLength(password) > 72) {
            return res.status(400).json({
                error: 'Password must be at least 8 characters and no more than 72 bytes'
            });
        }

        const normalizedEmail = email.trim().toLowerCase();

        const existingUser = await User.findOne({
            where: { email: normalizedEmail }
        });

        if (existingUser) {
            return res.status(409).json({
                error: 'Email already registered'
            });
        }

        const hashedPassword = await bcrypt.hash(password, 12);

        const user = await sequelize.transaction(async (transaction) => {
            const student = await Student.create({
                name: name.trim(),
                email: normalizedEmail
            }, { transaction });

            return User.create({
                username: username.trim(),
                email: normalizedEmail,
                password: hashedPassword,
                role: 'student',
                studentId: student.id
            }, { transaction });
        });

        res.status(201).json({
            message: 'User registered successfully',
            user: {
                id: user.id,
                username: user.username,
                email: user.email,
                role: user.role,
                studentId: user.studentId
            }
        });

    } catch (error) {
        if (error.name === 'SequelizeUniqueConstraintError') {
            return res.status(409).json({
                error: 'Username or email already exists'
            });
        }

        next(error);
    }
});

// Login and generate JWT
router.post('/login', async (req, res, next) => {
    try {
        const { email, password } = req.body;

        if (typeof email !== 'string' ||
            typeof password !== 'string' ||
            !email.trim() || !password ||
            Buffer.byteLength(password) > 72) {
            return res.status(400).json({
                error: 'Valid email and password are required'
            });
        }

        const user = await User.findOne({
            where: { email: email.trim().toLowerCase() }
        });

        if (!user || !(await bcrypt.compare(password, user.password))) {
            return res.status(401).json({
                error: 'Invalid email or password'
            });
        }

        const token = jwt.sign({
            id: user.id,
            tokenVersion: user.tokenVersion
        }, process.env.JWT_SECRET, {
            algorithm: 'HS256',
            expiresIn: process.env.JWT_EXPIRES_IN || '24h'
        });

        res.status(200).json({
            message: 'Login successful',
            token,
            user: {
                id: user.id,
                username: user.username,
                email: user.email,
                role: user.role,
                studentId: user.studentId
            }
        });

    } catch (error) {
        next(error);
    }
});

// Logout and invalidate existing tokens
router.post('/logout', requireAuth, async (req, res, next) => {
    try {
        await User.increment('tokenVersion', {
            where: { id: req.user.id }
        });

        res.status(200).json({
            message: 'Logout successful'
        });

    } catch (error) {
        next(error);
    }
});

// Get authenticated user profile
router.get('/me', requireAuth, (req, res) => {
    res.status(200).json(req.user);
});

module.exports = router;