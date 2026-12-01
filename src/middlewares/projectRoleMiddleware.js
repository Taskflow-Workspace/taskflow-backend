const pool = require('../config/db');

function requireProjectAccess(allowedRoles = ['owner', 'member']) {
    return async (req, res, next) => {
        try {
            if (!req.user) {
                return res.status(403).json({ message: 'Profil pengguna belum terdaftar di sistem' });
            }

            const projectId = req.params.projectId || req.body.project_id;
            const [rows] = await pool.query(
                'SELECT role FROM project_members WHERE project_id = ? AND user_id = ?',
                [projectId, req.user.id]
            );

            if (!rows.length) {
                return res.status(403).json({ message: 'Anda bukan anggota proyek ini' });
            }

            if (!allowedRoles.includes(rows[0].role)) {
                return res.status(403).json({ message: 'Akses khusus pemilik/admin proyek' });
            }

            req.projectRole = rows[0].role;
            next();
            } catch (error) {
                next(error);
            }
    };
}

module.exports = requireProjectAccess;