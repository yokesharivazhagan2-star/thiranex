import express from 'express';
import {
  getProjects,
  getProjectById,
  createProject,
  resetSeedProjects,
} from '../controllers/projectController.js';

const router = express.Router();

router.get('/', getProjects);
router.get('/:id', getProjectById);
router.post('/', createProject);
router.post('/seed', resetSeedProjects);

export default router;
