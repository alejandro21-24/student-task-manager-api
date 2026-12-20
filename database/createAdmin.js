require('dotenv').config();

const bcrypt = require('bcrypt');
const { sequelize, User } = require('./models');

async function createAdmin() {
    try {
        await sequelize.authenticate();
        await sequelize.sync();

        const email = process.env.ADMIN_EMAIL;
        const password = process.env.ADMIN_PASSWORD;

        if (!email || !password ||
            password.length < 12 ||
            Buffer.byteLength(password) > 72) {
            throw new Error('Valid admin credentials are required');
        }

        const existingAdmin = await User.findOne({
            where: { email }
        });

        if (existingAdmin) {
            console.log('Email already registered.');
            return;
        }

        const hashedPassword = await bcrypt.hash(password, 12);

        await User.create({
            username: 'admin',
            email,
            password: hashedPassword,
            role: 'admin',
            studentId: null
        });

        console.log('Admin account created successfully.');

    } catch (error) {
        console.error('Error:', error.message);
        process.exitCode = 1;
    } finally {
        await sequelize.close();
    }
}

createAdmin();