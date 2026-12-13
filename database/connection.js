require('dotenv').config();
const { Sequelize } = require('sequelize');

// Configure the SQLite database connection.
const sequelize = new Sequelize({
    dialect: 'sqlite',
    storage: process.env.NODE_ENV === 'test'
        ? ':memory:'
        : process.env.DB_STORAGE || 'studyflow.db',
    logging: false
});

module.exports = sequelize;