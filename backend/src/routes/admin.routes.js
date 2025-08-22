import { Router } from 'express';
import { body, query as q } from 'express-validator';
import { requireRole, authRequired } from '../middlewares/auth.js';
import { handleValidation } from '../middlewares/validate.js';
import { dashboardStats, addUser, addStore, listUsers, listStores } from '../controllers/admin.controller.js';
import { ROLES } from '../utils/roles.js';


const router = Router();
router.use(authRequired, requireRole(ROLES.ADMIN));


router.get('/dashboard', dashboardStats);


router.post('/users', [
body('name').isLength({ min: 20, max: 60 }),
body('email').isEmail(),
body('address').optional({ nullable: true }).isLength({ max: 400 }),
body('password')
.isLength({ min: 8, max: 16 })
.matches(/[A-Z]/)
.matches(/[^A-Za-z0-9]/),
body('role').isIn(Object.values(ROLES))
], handleValidation, addUser);


router.post('/stores', [
body('name').isLength({ min: 1, max: 60 }),
body('email').isEmail(),
body('address').optional({ nullable: true }).isLength({ max: 400 }),
body('ownerId').optional({ nullable: true }).isInt({ min: 1 }),
], handleValidation, addStore);


router.get('/users', [
q('name').optional().isString(),
q('email').optional().isString(),
q('address').optional().isString(),
q('role').optional().isIn(Object.values(ROLES)),
q('sortBy').optional().isString(),
q('sortOrder').optional().isIn(['asc','desc'])
], handleValidation, listUsers);


router.get('/stores', [
q('name').optional().isString(),
q('email').optional().isString(),
q('address').optional().isString(),
q('sortBy').optional().isString(),
q('sortOrder').optional().isIn(['asc','desc'])
], handleValidation, listStores);


export default router;