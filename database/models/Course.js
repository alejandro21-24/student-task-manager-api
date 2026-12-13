const { DataTypes } = require('sequelize');
const sequelize = require('../connection');

// Course model stores academic courses.
const Course = sequelize.define('Course', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    name: {
        type: DataTypes.STRING,
        allowNull: false,
        validate: {
            notEmpty: true
        }
    },
    courseCode: {
        type: DataTypes.STRING,
        allowNull: false,
        validate: {
            notEmpty: true
        }
    },
    studentId: {
        type: DataTypes.INTEGER,
        allowNull: false
    }
});

module.exports = Course;