import { query } from '../config/db.js';


export async function ownerDashboard(req, res) {
try {
// list all stores owned by this owner with avg + rater count
const stores = await query(
`SELECT s.id, s.name, s.address,
ROUND(AVG(r.rating),2) AS averageRating,
COUNT(r.id) AS totalRatings
FROM stores s
LEFT JOIN ratings r ON r.store_id = s.id
WHERE s.owner_id = ?
GROUP BY s.id
ORDER BY s.name ASC`,
[req.user.id]
);


// Also include list of users who rated each store
const ratingsByStore = await query(
`SELECT r.store_id, u.id AS user_id, u.name AS user_name, u.email AS user_email, r.rating, r.updated_at
FROM ratings r
JOIN users u ON u.id = r.user_id
JOIN stores s ON s.id = r.store_id
WHERE s.owner_id = ?
ORDER BY r.updated_at DESC`,
[req.user.id]
);


res.json({ stores, ratingsByStore });
} catch (e) {
console.error(e);
res.status(500).json({ message: 'Failed to load owner dashboard' });
}
}