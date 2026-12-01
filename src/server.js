const app = require('./app');
const pool = require('./config/db');
require('dotenv').config();

const PORT = process.env.PORT || 5000;

async function startServer() {
    try {
        const connection = await pool.getConnection();
        console.log('Terhubung ke database MySQL (XAMPP).');
        connection.release();

        app.listen(PORT, () => {
            console.log(`Server TaskFlow berjalan di http://localhost:${PORT}`);
        });
    } catch (error) {
        console.error('Gagal menghubungkan ke MySQL:', error.message);
        process.exit(1);
    }
}

startServer();