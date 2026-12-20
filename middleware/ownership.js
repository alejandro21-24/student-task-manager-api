function canAccessStudent(user, studentId) {
    if (!user) {
        return false;
    }

    if (user.role === 'admin') {
        return true;
    }

    return user.role === 'student' &&
        user.studentId !== null &&
        user.studentId !== undefined &&
        studentId !== null &&
        studentId !== undefined &&
        Number(user.studentId) === Number(studentId);
}

module.exports = { canAccessStudent };