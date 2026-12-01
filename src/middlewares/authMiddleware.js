const admin = require('../config/firebase');
const pool = require('../config/db');

async function verifyFirebaseToken(req, res, next) {
    try {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return res.status(401).json({ message: 'Token autentikasi tidak ditemukan' });
    }

    const idToken = authHeader.split(' ')[1];
    const decodedToken = await admin.auth().verifyIdToken(idToken);

    const [rows] = await pool.query(
        'SELECT id, firebase_uid, full_name, username, email, avatar_url FROM users WHERE firebase_uid = ?',
        [decodedToken.uid]
    );

    req.firebaseUser = decodedToken;
    req.user = rows[0] || null;
    next();
    } catch (error) {
    return res.status(401).json({ message: 'Token Firebase tidak valid atau kedaluwarsa' });
    }
}

module.exports = verifyFirebaseToken;
