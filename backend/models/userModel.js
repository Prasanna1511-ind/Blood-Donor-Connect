const db = require('../config/db');

// Create a new user
const createUser = async (
    full_name,
    email,
    phone,
    password_hash,
    role
) => {
    const sql = `
        INSERT INTO users
        (full_name, email, phone, password_hash, role)
        VALUES (?, ?, ?, ?, ?)
    `;

    const [result] = await db.execute(sql, [
        full_name,
        email,
        phone,
        password_hash,
        role
    ]);

    return result;
};

// Find user by email
const findUserByEmail = async (email) => {
    const sql = `
        SELECT * FROM users
        WHERE email = ?
    `;

    const [rows] = await db.execute(sql, [email]);

    return rows[0];
};

// Export functions
module.exports = {
    createUser,
    findUserByEmail
};