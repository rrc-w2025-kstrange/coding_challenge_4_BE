import { Router } from 'express';
import { setClaims } from "../controllers/adminController"

const adminRoutes: Router = Router();

adminRoutes.post('/setCustomClaims', setClaims);


export default adminRoutes;
