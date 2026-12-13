const {
    sequelize,
    Student,
    Course,
    Task
} = require('./models');

// Populate the database with realistic sample data.
async function seedDatabase() {
    try {
        await sequelize.sync({ force: true });

        const students = await Student.bulkCreate([
            {
                name: 'Daniel Rivera',
                email: 'daniel@example.com'
            },
            {
                name: 'Maria Torres',
                email: 'maria@example.com'
            },
            {
                name: 'James Miller',
                email: 'james@example.com'
            }
        ]);

        const courses = await Course.bulkCreate([
            {
                name: 'Backend Development',
                courseCode: 'CS301',
                studentId: students[0].id
            },
            {
                name: 'Ethical Hacking',
                courseCode: 'CYB302',
                studentId: students[0].id
            },
            {
                name: 'Marketing Strategy',
                courseCode: 'BUS310',
                studentId: students[1].id
            },
            {
                name: 'Data Structures',
                courseCode: 'CS205',
                studentId: students[1].id
            },
            {
                name: 'Database Management',
                courseCode: 'CS320',
                studentId: students[2].id
            }
        ]);

        await Task.bulkCreate([
            {
                title: 'Build REST API',
                description: 'Complete the backend MVP.',
                dueDate: '2026-12-14',
                status: 'in-progress',
                priority: 'high',
                courseId: courses[0].id
            },
            {
                title: 'Write Unit Tests',
                description: 'Test API endpoints using Jest.',
                dueDate: '2026-12-15',
                status: 'pending',
                priority: 'high',
                courseId: courses[0].id
            },
            {
                title: 'Security Assessment',
                description: 'Analyze security vulnerabilities.',
                dueDate: '2026-12-16',
                status: 'completed',
                priority: 'medium',
                courseId: courses[1].id
            },
            {
                title: 'Marketing Plan',
                description: 'Prepare the final marketing strategy.',
                dueDate: '2026-12-17',
                status: 'in-progress',
                priority: 'high',
                courseId: courses[2].id
            },
            {
                title: 'Algorithm Practice',
                description: 'Solve three coding problems.',
                dueDate: '2026-12-18',
                status: 'pending',
                priority: 'medium',
                courseId: courses[3].id
            },
            {
                title: 'Database Design',
                description: 'Create relational database models.',
                dueDate: '2026-12-19',
                status: 'completed',
                priority: 'low',
                courseId: courses[4].id
            }
        ]);

        console.log('Database seeded successfully.');
        console.log('3 students created.');
        console.log('5 courses created.');
        console.log('6 tasks created.');

    } catch (error) {
        console.error('Seeding failed:', error.message);
        process.exitCode = 1;
    } finally {
        await sequelize.close();
    }
}

seedDatabase();