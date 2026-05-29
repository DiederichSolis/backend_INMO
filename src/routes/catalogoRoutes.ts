import { Router } from 'express';
import * as catalogoController from '../controllers/catalogoController.js';

const router = Router();

// ======================= REGIONES =======================
router.get('/regiones', catalogoController.listRegiones);
router.post('/regiones', catalogoController.createRegion);
router.put('/regiones/:id', catalogoController.updateRegion);
router.delete('/regiones/:id', catalogoController.deleteRegion);

// ======================= PAISES =======================
router.get('/paises/:regionId', catalogoController.listPaises); // Obtener paises por region (asi esta en el controller)
router.post('/paises', catalogoController.createPais);
router.put('/paises/:id', catalogoController.updatePais);
router.delete('/paises/:id', catalogoController.deletePais);

// ======================= DEPARTAMENTOS =======================
router.get('/departamentos/:paisId', catalogoController.listDepartamentos);
router.post('/departamentos', catalogoController.createDepartamento);
router.put('/departamentos/:id', catalogoController.updateDepartamento);
router.delete('/departamentos/:id', catalogoController.deleteDepartamento);

// ======================= MUNICIPIOS =======================
router.get('/municipios/:departamentoId', catalogoController.listMunicipios);
router.post('/municipios', catalogoController.createMunicipio);
router.put('/municipios/:id', catalogoController.updateMunicipio);
router.delete('/municipios/:id', catalogoController.deleteMunicipio);

// ======================= COMUNIDADES =======================
router.get('/comunidades/:municipioId', catalogoController.listComunidades);
router.post('/comunidades', catalogoController.createComunidad);
router.put('/comunidades/:id', catalogoController.updateComunidad);
router.delete('/comunidades/:id', catalogoController.deleteComunidad);

// ======================= ESCOLARIDADES =======================
router.get('/escolaridades', catalogoController.listEscolaridades);
router.post('/escolaridades', catalogoController.createEscolaridad);
router.put('/escolaridades/:id', catalogoController.updateEscolaridad);
router.delete('/escolaridades/:id', catalogoController.deleteEscolaridad);

// ======================= PERIODOS DE CENSO =======================
router.get('/periodos', catalogoController.listPeriodos);
router.post('/periodos', catalogoController.createPeriodo);
router.put('/periodos/:id', catalogoController.updatePeriodo);
router.delete('/periodos/:id', catalogoController.deletePeriodo);

export default router;
