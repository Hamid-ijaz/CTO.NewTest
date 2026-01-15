import { Router } from 'express';
import { UserController } from '../controllers/UserController';
import { authMiddleware } from '../middleware/authMiddleware';
import { roleMiddleware } from '../middleware/roleMiddleware';

const router = Router();

router.use(authMiddleware);

router.get('/', roleMiddleware(['Admin', 'User']), UserController.getAll);
router.get('/:id', roleMiddleware(['Admin', 'User']), UserController.getById);
router.post('/', roleMiddleware(['Admin']), UserController.create);
router.put('/:id', roleMiddleware(['Admin', 'User']), UserController.update);
router.delete('/:id', roleMiddleware(['Admin']), UserController.delete);

export default router;
