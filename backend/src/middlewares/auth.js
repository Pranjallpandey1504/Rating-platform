import jwt from 'jsonwebtoken';
import { ROLES } from '../utils/roles.js';


export function authRequired(req, res, next) {
const header = req.headers.authorization || '';
const token = header.startsWith('Bearer ') ? header.slice(7) : null;
if (!token) return res.status(401).json({ message: 'Missing token' });
try {
const decoded = jwt.verify(token, process.env.JWT_SECRET);
req.user = decoded; // { id, role, name, email }
next();
} catch (e) {
return res.status(401).json({ message: 'Invalid/expired token' });
}
}


export function requireRole(...allowed) {
return (req, res, next) => {
if (!req.user) return res.status(401).json({ message: 'Unauthorized' });
if (!allowed.includes(req.user.role)) {
return res.status(403).json({ message: 'Forbidden: insufficient role' });
}
next();
};
}