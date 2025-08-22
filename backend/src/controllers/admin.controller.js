import { query } from '../config/db.js';
import bcrypt from 'bcryptjs';
import { ROLES } from '../utils/roles.js';

// 📊 Dashboard stats
export async function dashboardStats(req, res) {
  try {
    const [{ totalUsers }] = await query('SELECT COUNT(*) AS totalUsers FROM users');
    const [{ totalStores }] = await query('SELECT COUNT(*) AS totalStores FROM stores');
    const [{ totalRatings }] = await query('SELECT COUNT(*) AS totalRatings FROM ratings');
    res.json({ totalUsers, totalStores, totalRatings });
  } catch (e) {
    console.error(e);
    res.status(500).json({ message: 'Failed to load stats' });
  }
}

// 👤 Add user (Admin only)
export async function addUser(req, res) {
  const { name, email, address, password, role } = req.body;
  try {
    if (!Object.values(ROLES).includes(role)) {
      return res.status(400).json({ message: 'Invalid role' });
    }
    const exists = await query('SELECT id FROM users WHERE email = ?', [email]);
    if (exists.length) {
      return res.status(409).json({ message: 'Email already exists' });
    }
    const hash = await bcrypt.hash(password, 10);
    const result = await query(
      'INSERT INTO users (name, email, password, address, role) VALUES (?,?,?,?,?)',
      [name, email, hash, address || null, role]
    );
    res.status(201).json({ id: result.insertId, name, email, address, role });
  } catch (e) {
    console.error(e);
    res.status(500).json({ message: 'Failed to add user' });
  }
}

// 🏪 Add store
export async function addStore(req, res) {
  const { name, email, address, ownerId } = req.body;
  try {
    let owner_id = null;
    if (ownerId) {
      const owners = await query('SELECT id, role FROM users WHERE id = ?', [ownerId]);
      if (!owners.length) return res.status(400).json({ message: 'Owner not found' });
      if (owners[0].role !== ROLES.OWNER) {
        return res.status(400).json({ message: 'User is not an OWNER' });
      }
      owner_id = ownerId;
    }
    const result = await query(
      'INSERT INTO stores (name, email, address, owner_id) VALUES (?,?,?,?)',
      [name, email, address || null, owner_id]
    );
    res.status(201).json({ id: result.insertId, name, email, address, owner_id });
  } catch (e) {
    console.error(e);
    res.status(500).json({ message: 'Failed to add store' });
  }
}

// 📋 List users
export async function listUsers(req, res) {
  try {
    const { name = '', email = '', address = '', role = '', sortBy = 'name', sortOrder = 'asc' } = req.query;
    const allowedSort = new Set(['name', 'email', 'address', 'role', 'created_at']);
    const sort = allowedSort.has(sortBy) ? sortBy : 'name';
    const order = sortOrder.toLowerCase() === 'desc' ? 'DESC' : 'ASC';

    const rows = await query(
      `SELECT id, name, email, address, role, created_at
       FROM users
       WHERE name LIKE ? AND email LIKE ? AND address LIKE ? AND (? = '' OR role = ?)
       ORDER BY ${sort} ${order}`,
      [`%${name}%`, `%${email}%`, `%${address}%`, role, role]
    );
    res.json(rows);
  } catch (e) {
    console.error(e);
    res.status(500).json({ message: 'Failed to list users' });
  }
}

// 📋 List stores
export async function listStores(req, res) {
  try {
    const { name = '', email = '', address = '', sortBy = 'name', sortOrder = 'asc' } = req.query;
    const allowedSort = new Set(['name', 'email', 'address', 'created_at']);
    const sort = allowedSort.has(sortBy) ? sortBy : 'name';
    const order = sortOrder.toLowerCase() === 'desc' ? 'DESC' : 'ASC';

    const rows = await query(
      `SELECT s.id, s.name, s.email, s.address,
              ROUND(AVG(r.rating),2) AS averageRating,
              COUNT(r.id) AS totalRatings
       FROM stores s
       LEFT JOIN ratings r ON r.store_id = s.id
       WHERE s.name LIKE ? AND s.email LIKE ? AND s.address LIKE ?
       GROUP BY s.id
       ORDER BY ${sort} ${order}`,
      [`%${name}%`, `%${email}%`, `%${address}%`]
    );
    res.json(rows);
  } catch (e) {
    console.error(e);
    res.status(500).json({ message: 'Failed to list stores' });
  }
}
