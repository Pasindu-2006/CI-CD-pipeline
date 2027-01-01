import { Router } from 'express';
import * as c from '../controllers/task.controller.js';

const router = Router();

router.route('/').get(c.getTasks).post(c.createTask);
router.route('/:id').get(c.getTask).put(c.updateTask).delete(c.deleteTask);

export default router;