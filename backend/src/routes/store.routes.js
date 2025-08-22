import { Router } from 'express';
import { authRequired, requireRole } from '../middlewares/auth.js';
import { handleValidation } from '../middlewares/validate.js';
import { body, param, query as q } from 'express-validator';
import { listAllStoresForUser, rateStore } from '../controllers/store.controller.js';
import { ROLES } from '../utils/roles.js';


const router = Router();
router.use(authRequired, requireRole(ROLES.USER));


router.get('/', [
q('q').optional().isString(),
q('address').optional().isString(),
q('sortBy').optional().isString(),
q('sortOrder').optional().isIn(['asc','desc'])
], handleValidation, listAllStoresForUser);


router.post('/:id/rating', [
param('id').isInt({ min: 1 }),
body('rating').isInt({ min: 1, max: 5 })
], handleValidation, rateStore);


export default router;