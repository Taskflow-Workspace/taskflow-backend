// src/controllers/authController.js
const pool = require('../config/db');

async function syncUser(req, res, next) {
    try {
        const { uid, email, name, picture } = req.firebaseUser;
        const { full_name, username } = req.body;

        if (req.user) {
            return res.json({ user: req.user });
        }

        const baseUsername = (
            username ||
            email?.split('@')[0] ||
            `user_${uid.slice(0, 6)}`
        )
            .toLowerCase()
            .replace(/[^a-z0-9_]/g, '_');

        const finalFullName = full_name || name || 'Pengguna TaskFlow';

        const [result] = await pool.query(
            `INSERT INTO users (firebase_uid, full_name, username, email, avatar_url)
            VALUES (?, ?, ?, ?, ?)`,
            [uid, finalFullName, baseUsername, email, picture || null]
        );

        const [created] = await pool.query('SELECT * FROM users WHERE id = ?', [result.insertId]);
        return res.status(201).json({ user: created[0] });
        } catch (error) {
        if (error.code === 'ER_DUP_ENTRY') {
            return res.status(409).json({ message: 'Username atau email sudah digunakan' });
            }
            next(error);
        }
}

async function getMe(req, res) {
    return res.json({ user: req.user });
}

module.exports = { syncUser, getMe };