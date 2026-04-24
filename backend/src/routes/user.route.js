import { Router } from 'express';
import { User } from '../models/user.model.js';
import { loginUser, logoutUser, registerUser } from '../controllers/user.controller.js';

const router = Router();
router.route('/register').post(registerUser);
router.route('/login').post(loginUser);
router.route('/logout').post(logoutUser);

export default router;