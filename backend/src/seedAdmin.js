import dotenv from 'dotenv';
import bcrypt from 'bcryptjs';
import { query } from './config/db.js';
import { ROLES } from './utils/roles.js';


dotenv.config();


(async () => {
try {
const { ADMIN_NAME, ADMIN_EMAIL, ADMIN_PASSWORD, ADMIN_ADDRESS } = process.env;
if (!ADMIN_EMAIL || !ADMIN_PASSWORD) {
console.error('Set ADMIN_EMAIL and ADMIN_PASSWORD in .env');
process.exit(1);
}
const exists = await query('SELECT id FROM users WHERE email = ?', [ADMIN_EMAIL]);
if (exists.length) {
console.log('Admin already exists');
process.exit(0);
}
const hash = await bcrypt.hash(ADMIN_PASSWORD, 10);
const result = await query(
'INSERT INTO users (name, email, password, address, role) VALUES (?,?,?,?,?)',
[ADMIN_NAME || 'Super Admin', ADMIN_EMAIL, hash, ADMIN_ADDRESS || null, ROLES.ADMIN]
);
console.log('Admin created with id:', result.insertId);
process.exit(0);
} catch (e) {
console.error(e);
process.exit(1);
}
})();