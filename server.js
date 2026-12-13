require('dotenv').config();

const app = require('./app');
const { sequelize } = require('./database/models');

const PORT = process.env.PORT || 3000;

// Connect to the database and start the server.
async function startServer() {
    try {
        await sequelize.authenticate();
        await sequelize.sync();

        console.log('Database connected successfully.');

        app.listen(PORT, () => {
            console.log(
                `Server running at http://localhost:${PORT}`
            );
        });
    } catch (error) {
        console.error('Unable to start server:', error.message);
        process.exit(1);
    }
}

startServer();