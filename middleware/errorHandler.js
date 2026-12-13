const {
    ValidationError,
    UniqueConstraintError,
    ForeignKeyConstraintError
} = require('sequelize');

// Centralized API error handling.
function errorHandler(error, req, res, next) {
    if (error.type === 'entity.parse.failed') {
        return res.status(400).json({
            error: 'Invalid JSON format'
        });
    }

    if (error instanceof UniqueConstraintError) {
        return res.status(409).json({
            error: 'A record with this value already exists'
        });
    }

    if (error instanceof ValidationError) {
        return res.status(400).json({
            error: 'Validation failed',
            details: error.errors.map(item => item.message)
        });
    }

    if (error instanceof ForeignKeyConstraintError) {
        return res.status(400).json({
            error: 'Invalid database relationship'
        });
    }

    console.error(error);

    res.status(500).json({
        error: 'Internal server error'
    });
}

module.exports = errorHandler;