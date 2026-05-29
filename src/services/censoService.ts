import { supabase } from '../config/supabase.js';

export const saveHojaCenso = async (hojaData: any) => {
    const { data, error } = await supabase.from('hojas_censo').insert([hojaData]).select();
    if (error) throw new Error(error.message);
    return data;
};

export const saveDetallesHabitantes = async (detallesData: any[]) => {
    const { data, error } = await supabase.from('detalle_habitantes').insert(detallesData).select();
    if (error) throw new Error(error.message);
    return data;
};

// Servicio para reportes básicos
export const getCensoReportData = async () => {
    // Ejemplo de reporte, usando vistas o joins directo desde supabase-js 
    // En supabase podemos usar queries a views definidas en BD.
    // Aqui usamos un eq, etc.
    const { data, error } = await supabase.from('detalle_habitantes').select(`
        *,
        hojas_censo (
            *,
            comunidades (
                *,
                municipios (
                    *,
                    departamentos (
                        *,
                        paises (
                            *,
                            regiones (*)
                        )
                    )
                )
            )
        )
    `);
    if (error) throw new Error(error.message);
    return data;
};
