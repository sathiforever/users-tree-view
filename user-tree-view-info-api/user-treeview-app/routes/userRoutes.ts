import { Router } from 'express';
const router = Router();
import { getUsers } from '../controllers/userController.js';

router.get('/getUserList', getUsers);

export default router;
