const { sequelize } = require('./models');

// Initialize all database tables.
async function setupDatabase() {
    try {
        await sequelize.authenticate();
        await sequelize.sync();

        console.log('Database connected successfully.');
        console.log('All tables created successfully.');
    } catch (error) {
        console.error('Database setup failed:', error.message);
        process.exitCode = 1;
    } finally {
        await sequelize.close();
    }
}

setupDatabase();