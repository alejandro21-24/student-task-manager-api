const express = require('express');

const studentRoutes = require('./routes/students');
const courseRoutes = require('./routes/courses');
const taskRoutes = require('./routes/tasks');
const authRoutes = require('./routes/auth');

const logger = require('./middleware/logger');
const errorHandler = require('./middleware/errorHandler');

const app = express();

// Global middleware
app.use(logger);
app.use(express.json());

// Welcome endpoint
app.get('/', (req, res) => {
    res.status(200).json({
        message: 'Welcome to Student Task Manager API',
        version: '2.0.0',
        endpoints: {
            authentication: '/api/auth',
            students: '/api/students',
            courses: '/api/courses',
            tasks: '/api/tasks'
        }
    });
});

// API routes
app.use('/api/auth', authRoutes);
app.use('/api/students', studentRoutes);
app.use('/api/courses', courseRoutes);
app.use('/api/tasks', taskRoutes);

// Handle unknown endpoints
app.use((req, res) => {
    res.status(404).json({
        error: 'Endpoint not found'
    });
});

// Centralized error handling
app.use(errorHandler);

module.exports = app;