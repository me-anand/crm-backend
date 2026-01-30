import { Router } from 'express';
const router = Router();
import { getAllCases, createCase, updateCase } from '../controllers/caseController';
import auth from '../middleware/authMiddleware'; // Protect these routes

router.get('/', auth, getAllCases);
router.post('/', auth, createCase);
router.patch('/:id', auth, updateCase);

export default router;