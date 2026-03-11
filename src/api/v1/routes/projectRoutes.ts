import { Router } from 'express';
import { 
    createProject, 
    getAllProjects, 
} from '../controllers/projectController';
import { validateRequest } from "../middleware/validate";
import { eventSchemas } from "../validation/Schemas";
import authenticate from "../middleware/authenticate";
import authorize from "../middleware/authorize";


const router: Router = Router();

router.post('/', authenticate, authorize({hasRole:["admin", "lead"], allowSameUser: true}), validateRequest(eventSchemas.create), createProject);
router.get('/', authenticate, getAllProjects);


export default router;
