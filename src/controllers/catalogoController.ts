import type { Request, Response } from 'express';
import * as catalogoService from '../services/catalogoService.js';

const handleError = (res: Response, error: any) => {
    res.status(500).json({ error: error.message });
};

// ======================= REGIONES =======================
export const listRegiones = async (req: Request, res: Response) => {
    try { res.json(await catalogoService.getRegiones()); } catch (e) { handleError(res, e); }
};
export const createRegion = async (req: Request, res: Response) => {
    try { res.status(201).json(await catalogoService.createRegion(req.body)); } catch (e) { handleError(res, e); }
};
export const updateRegion = async (req: Request, res: Response) => {
    try { res.json(await catalogoService.updateRegion(Number(req.params.id), req.body)); } catch (e) { handleError(res, e); }
};
export const deleteRegion = async (req: Request, res: Response) => {
    try { res.json(await catalogoService.deleteRegion(Number(req.params.id))); } catch (e) { handleError(res, e); }
};

// ======================= PAISES =======================
export const listPaises = async (req: Request, res: Response) => {
    try { res.json(await catalogoService.getPaisesByRegion(Number(req.params.regionId))); } catch (e) { handleError(res, e); }
};
export const createPais = async (req: Request, res: Response) => {
    try { res.status(201).json(await catalogoService.createPais(req.body)); } catch (e) { handleError(res, e); }
};
export const updatePais = async (req: Request, res: Response) => {
    try { res.json(await catalogoService.updatePais(Number(req.params.id), req.body)); } catch (e) { handleError(res, e); }
};
export const deletePais = async (req: Request, res: Response) => {
    try { res.json(await catalogoService.deletePais(Number(req.params.id))); } catch (e) { handleError(res, e); }
};

// ======================= DEPARTAMENTOS =======================
export const listDepartamentos = async (req: Request, res: Response) => {
    try { res.json(await catalogoService.getDepartamentosByPais(Number(req.params.paisId))); } catch (e) { handleError(res, e); }
};
export const createDepartamento = async (req: Request, res: Response) => {
    try { res.status(201).json(await catalogoService.createDepartamento(req.body)); } catch (e) { handleError(res, e); }
};
export const updateDepartamento = async (req: Request, res: Response) => {
    try { res.json(await catalogoService.updateDepartamento(Number(req.params.id), req.body)); } catch (e) { handleError(res, e); }
};
export const deleteDepartamento = async (req: Request, res: Response) => {
    try { res.json(await catalogoService.deleteDepartamento(Number(req.params.id))); } catch (e) { handleError(res, e); }
};

// ======================= MUNICIPIOS =======================
export const listMunicipios = async (req: Request, res: Response) => {
    try { res.json(await catalogoService.getMunicipiosByDepartamento(Number(req.params.departamentoId))); } catch (e) { handleError(res, e); }
};
export const createMunicipio = async (req: Request, res: Response) => {
    try { res.status(201).json(await catalogoService.createMunicipio(req.body)); } catch (e) { handleError(res, e); }
};
export const updateMunicipio = async (req: Request, res: Response) => {
    try { res.json(await catalogoService.updateMunicipio(Number(req.params.id), req.body)); } catch (e) { handleError(res, e); }
};
export const deleteMunicipio = async (req: Request, res: Response) => {
    try { res.json(await catalogoService.deleteMunicipio(Number(req.params.id))); } catch (e) { handleError(res, e); }
};

// ======================= COMUNIDADES =======================
export const listComunidades = async (req: Request, res: Response) => {
    try { res.json(await catalogoService.getComunidadesByMunicipio(Number(req.params.municipioId))); } catch (e) { handleError(res, e); }
};
export const createComunidad = async (req: Request, res: Response) => {
    try { res.status(201).json(await catalogoService.createComunidad(req.body)); } catch (e) { handleError(res, e); }
};
export const updateComunidad = async (req: Request, res: Response) => {
    try { res.json(await catalogoService.updateComunidad(Number(req.params.id), req.body)); } catch (e) { handleError(res, e); }
};
export const deleteComunidad = async (req: Request, res: Response) => {
    try { res.json(await catalogoService.deleteComunidad(Number(req.params.id))); } catch (e) { handleError(res, e); }
};

// ======================= ESCOLARIDADES =======================
export const listEscolaridades = async (req: Request, res: Response) => {
    try { res.json(await catalogoService.getEscolaridades()); } catch (e) { handleError(res, e); }
};
export const createEscolaridad = async (req: Request, res: Response) => {
    try { res.status(201).json(await catalogoService.createEscolaridad(req.body)); } catch (e) { handleError(res, e); }
};
export const updateEscolaridad = async (req: Request, res: Response) => {
    try { res.json(await catalogoService.updateEscolaridad(Number(req.params.id), req.body)); } catch (e) { handleError(res, e); }
};
export const deleteEscolaridad = async (req: Request, res: Response) => {
    try { res.json(await catalogoService.deleteEscolaridad(Number(req.params.id))); } catch (e) { handleError(res, e); }
};

// ======================= PERIODOS DE CENSO =======================
export const listPeriodos = async (req: Request, res: Response) => {
    try { res.json(await catalogoService.getPeriodos()); } catch (e) { handleError(res, e); }
};
export const createPeriodo = async (req: Request, res: Response) => {
    try { res.status(201).json(await catalogoService.createPeriodo(req.body)); } catch (e) { handleError(res, e); }
};
export const updatePeriodo = async (req: Request, res: Response) => {
    try { res.json(await catalogoService.updatePeriodo(Number(req.params.id), req.body)); } catch (e) { handleError(res, e); }
};
export const deletePeriodo = async (req: Request, res: Response) => {
    try { res.json(await catalogoService.deletePeriodo(Number(req.params.id))); } catch (e) { handleError(res, e); }
};
