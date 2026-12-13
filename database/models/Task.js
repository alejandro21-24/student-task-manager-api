const { DataTypes } = require('sequelize');
const sequelize = require('../connection');

// Task model stores assignments and deadlines.
const Task = sequelize.define('Task', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    title: {
        type: DataTypes.STRING,
        allowNull: false,
        validate: {
            notEmpty: true
        }
    },
    description: {
        type: DataTypes.TEXT
    },
    dueDate: {
        type: DataTypes.DATEONLY,
        allowNull: false,
        validate: {
            isDate: true
        }
    },
    status: {
        type: DataTypes.STRING,
        allowNull: false,
        defaultValue: 'pending',
        validate: {
            isIn: [['pending', 'in-progress', 'completed']]
        }
    },
    priority: {
        type: DataTypes.STRING,
        allowNull: false,
        defaultValue: 'medium',
        validate: {
            isIn: [['low', 'medium', 'high']]
        }
    },
    courseId: {
        type: DataTypes.INTEGER,
        allowNull: false
    }
});

module.exports = Task;