const sequelize = require('../connection');
const Student = require('./Student');
const Course = require('./Course');
const Task = require('./Task');
const User = require('./User');

// One student can have one user account.
Student.hasOne(User, {
    foreignKey: 'studentId',
    onDelete: 'SET NULL'
});

User.belongsTo(Student, {
    foreignKey: 'studentId'
});

// One student can have multiple courses.
Student.hasMany(Course, {
    foreignKey: 'studentId',
    onDelete: 'CASCADE'
});

Course.belongsTo(Student, {
    foreignKey: 'studentId'
});

// One course can have multiple tasks.
Course.hasMany(Task, {
    foreignKey: 'courseId',
    onDelete: 'CASCADE'
});

Task.belongsTo(Course, {
    foreignKey: 'courseId'
});

module.exports = {
    sequelize,
    Student,
    Course,
    Task,
    User
};