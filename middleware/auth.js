const jwt = require('jsonwebtoken');
const { User } = require('../database/models');

async function requireAuth(req, res, next) {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return res.status(401).json({
            error: 'Authentication required'
        });
    }

    const token = authHeader.split(' ')[1];

    let decoded;

    try {
        decoded = jwt.verify(token, process.env.JWT_SECRET, {
            algorithms: ['HS256']
        });
    } catch (error) {
        return res.status(401).json({
            error: 'Invalid or expired token'
        });
    }

    try {
        const user = await User.findByPk(decoded.id);

        if (!user || user.tokenVersion !== decoded.tokenVersion) {
            return res.status(401).json({
                error: 'Invalid or revoked token'
            });
        }

        req.user = {
            id: user.id,
            username: user.username,
            email: user.email,
            role: user.role,
            studentId: user.studentId
        };

        next();
    } catch (error) {
        next(error);
    }
}

module.exports = requireAuth;