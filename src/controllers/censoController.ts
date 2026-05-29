import type { Request, Response } from 'express';
import * as censoService from '../services/censoService.js';

export const createCenso = async (req: Request, res: Response) => {
    try {
        const { hojaData, habitantes } = req.body;
        // 1. Guardar hoja
        const hojaResult = await censoService.saveHojaCenso(hojaData);
        const hojaId = hojaResult[0]?.id_hoja_censo;

        if (!hojaId) {
            return res.status(400).json({ error: 'No se pudo crear la hoja de censo' });
        }

        // 2. Insertar ID de hoja en cada habitante y guardar
        const habitantesData = habitantes.map((h: any) => ({
            ...h,
            id_hoja_censo: hojaId
        }));

        await censoService.saveDetallesHabitantes(habitantesData);

        res.status(201).json({ message: 'Censo guardado exitosamente', hojaId });
    } catch (error: any) {
        res.status(500).json({ error: error.message });
    }
};

export const getReporte = async (req: Request, res: Response) => {
    try {
        const data = await censoService.getCensoReportData();
        res.json(data);
    } catch (error: any) {
        res.status(500).json({ error: error.message });
    }
};
