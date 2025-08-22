import { Router } from 'express';
import { authRequired, requireRole } from '../middlewares/auth.js';
import { ownerDashboard } from '../controllers/owner.controller.js';
import { ROLES } from '../utils/roles.js';


const router = Router();
router.use(authRequired, requireRole(ROLES.OWNER));
router.get('/dashboard', ownerDashboard);
export default router;