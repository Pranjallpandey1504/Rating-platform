import dotenv from 'dotenv';
import app from './app.js';
import pool from './config/db.js';


dotenv.config();


const PORT = process.env.PORT || 5000;


(async () => {
// simple test connection
try {
await pool.getConnection();
console.log('MySQL connected');
} catch (e) {
console.error('MySQL connection failed', e);
process.exit(1);
}


app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
})();