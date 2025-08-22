import { Router } from 'express';
import { body } from 'express-validator';
import { signup, login, updatePassword } from '../controllers/auth.controller.js';
import { authRequired } from '../middlewares/auth.js';
import { handleValidation } from '../middlewares/validate.js';


const router = Router();


const nameRule = body('name')
.isLength({ min: 20, max: 60 }).withMessage('Name must be 20-60 characters');
const addressRule = body('address')
.optional({ nullable: true })
.isLength({ max: 400 }).withMessage('Address max 400 chars');
const passwordRule = body('password')
.isLength({ min: 8, max: 16 }).withMessage('Password 8-16 chars')
.matches(/[A-Z]/).withMessage('Must include an uppercase letter')
.matches(/[^A-Za-z0-9]/).withMessage('Must include a special character');
const emailRule = body('email').isEmail().withMessage('Invalid email');


router.post('/signup', [nameRule, emailRule, addressRule, passwordRule], handleValidation, signup);
router.post('/login', [emailRule, body('password').isString()], handleValidation, login);
router.patch('/update-password', authRequired, [
body('currentPassword').isString(),
body('newPassword')
.isLength({ min: 8, max: 16 }).withMessage('Password 8-16 chars')
.matches(/[A-Z]/).withMessage('Must include an uppercase letter')
.matches(/[^A-Za-z0-9]/).withMessage('Must include a special character')
], handleValidation, updatePassword);


export default router;