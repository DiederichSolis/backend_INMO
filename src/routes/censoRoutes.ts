import { Router } from 'express';
import { createCenso, getReporte } from '../controllers/censoController.js';

const router = Router();

router.post('/', createCenso);
router.get('/reporte', getReporte);

export default router;