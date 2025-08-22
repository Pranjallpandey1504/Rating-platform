import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { query } from '../config/db.js';
import { ROLES } from '../utils/roles.js';


function signToken(user) {
const payload = { id: user.id, email: user.email, role: user.role, name: user.name };
return jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: '7d' });
}


export async function signup(req, res) {
const { name, email, address, password } = req.body;
try {
const existing = await query('SELECT id FROM users WHERE email = ?', [email]);
if (existing.length) return res.status(409).json({ message: 'Email already registered' });
const hash = await bcrypt.hash(password, 10);
const result = await query(
'INSERT INTO users (name, email, password, address, role) VALUES (?,?,?,?,?)',
[name, email, hash, address || null, ROLES.USER]
);
const user = { id: result.insertId, name, email, role: ROLES.USER };
return res.status(201).json({ token: signToken(user), user });
} catch (e) {
console.error(e);
return res.status(500).json({ message: 'Signup failed' });
}
}


export async function login(req, res) {
const { email, password } = req.body;
try {
const users = await query('SELECT * FROM users WHERE email = ?', [email]);
if (!users.length) return res.status(401).json({ message: 'Invalid credentials' });
const user = users[0];
const ok = await bcrypt.compare(password, user.password);
if (!ok) return res.status(401).json({ message: 'Invalid credentials' });
return res.json({ token: signToken(user), user: { id: user.id, name: user.name, email: user.email, role: user.role } });
} catch (e) {
console.error(e);
return res.status(500).json({ message: 'Login failed' });
}
}


export async function updatePassword(req, res) {
const { currentPassword, newPassword } = req.body;
try {
const users = await query('SELECT * FROM users WHERE id = ?', [req.user.id]);
if (!users.length) return res.status(404).json({ message: 'User not found' });
const user = users[0];
const ok = await bcrypt.compare(currentPassword, user.password);
if (!ok) return res.status(400).json({ message: 'Current password incorrect' });
const hash = await bcrypt.hash(newPassword, 10);
await query('UPDATE users SET password = ? WHERE id = ?', [hash, req.user.id]);
return res.json({ message: 'Password updated' });
} catch (e) {
console.error(e);
return res.status(500).json({ message: 'Update failed' });
}
}