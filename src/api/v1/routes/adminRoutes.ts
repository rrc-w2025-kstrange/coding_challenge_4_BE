import { Router } from 'express';
import { 
    createProject, 
    getAllProjects, 
    getProjectById, 
    updateProject, 
    deleteProject
} from '../controllers/adminController';
import { validateRequest } from "../middleware/validate";
import { eventSchemas } from "../validation/Schemas";


const router: Router = Router();

router.post('/', validateRequest(eventSchemas.create), createProject);
router.get('/', getAllProjects);
router.get('/:id', validateRequest(eventSchemas.getById), getProjectById);
router.put('/:id', validateRequest(eventSchemas.update), updateProject);
router.delete('/:id', validateRequest(eventSchemas.delete), deleteProject);

export default router;
