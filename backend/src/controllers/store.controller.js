import { query } from '../config/db.js';


export async function listAllStoresForUser(req, res) {
try {
const { q = '', address = '', sortBy = 'name', sortOrder = 'asc' } = req.query;
const allowedSort = new Set(['name','address','created_at']);
const sort = allowedSort.has(sortBy) ? sortBy : 'name';
const order = sortOrder.toLowerCase() === 'desc' ? 'DESC' : 'ASC';


const rows = await query(
`SELECT s.id, s.name, s.address,
ROUND(AVG(r.rating),2) AS overallRating,
(SELECT rating FROM ratings WHERE user_id = ? AND store_id = s.id) AS userRating
FROM stores s
LEFT JOIN ratings r ON r.store_id = s.id
WHERE s.name LIKE ? AND s.address LIKE ?
GROUP BY s.id
ORDER BY ${sort} ${order}`,
[req.user.id, `%${q}%`, `%${address}%`]
);
res.json(rows);
} catch (e) {
console.error(e);
res.status(500).json({ message: 'Failed to load stores' });
}
}


export async function rateStore(req, res) {
const storeId = Number(req.params.id);
const { rating } = req.body;
try {
// ensure store exists
const stores = await query('SELECT id FROM stores WHERE id = ?', [storeId]);
if (!stores.length) return res.status(404).json({ message: 'Store not found' });


await query(
`INSERT INTO ratings (user_id, store_id, rating)
VALUES (?,?,?)
ON DUPLICATE KEY UPDATE rating = VALUES(rating), updated_at = CURRENT_TIMESTAMP`,
[req.user.id, storeId, rating]
);


const [{ avg }] = await query('SELECT ROUND(AVG(rating),2) AS avg FROM ratings WHERE store_id = ?', [storeId]);
res.status(201).json({ message: 'Rating saved', averageRating: avg });
} catch (e) {
console.error(e);
res.status(500).json({ message: 'Failed to rate store' });
}
}