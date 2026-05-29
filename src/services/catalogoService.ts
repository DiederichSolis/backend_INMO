import { supabase } from '../config/supabase.js';

// Helpers Genéricos para CRUD (ayudan a que el código sea limpio y reutilizable)
const getAll = async (table: string) => {
    const { data, error } = await supabase.from(table).select('*').eq('eliminado', false);
    if (error) throw new Error(error.message);
    return data;
};

const createOne = async (table: string, dataInput: any) => {
    const { data, error } = await supabase.from(table).insert([dataInput]).select();
    if (error) throw new Error(error.message);
    return data;
};

const updateOne = async (table: string, pkColumn: string, id: number, dataInput: any) => {
    const { data, error } = await supabase.from(table).update(dataInput).eq(pkColumn, id).select();
    if (error) throw new Error(error.message);
    return data;
};

const deleteOneSoft = async (table: string, pkColumn: string, id: number) => {
    const { data, error } = await supabase.from(table).update({ eliminado: true, activo: false }).eq(pkColumn, id).select();
    if (error) throw new Error(error.message);
    return data;
};

// ======================= REGIONES =======================
export const getRegiones = () => getAll('regiones');
export const createRegion = (data: any) => createOne('regiones', data);
export const updateRegion = (id: number, data: any) => updateOne('regiones', 'id_region', id, data);
export const deleteRegion = (id: number) => deleteOneSoft('regiones', 'id_region', id);

// ======================= PAISES =======================
export const getPaisesByRegion = async (id_region: number) => {
    const { data, error } = await supabase.from('paises').select('*').eq('id_region', id_region).eq('eliminado', false);
    if (error) throw new Error(error.message);
    return data;
};
export const createPais = (data: any) => createOne('paises', data);
export const updatePais = (id: number, data: any) => updateOne('paises', 'id_pais', id, data);
export const deletePais = (id: number) => deleteOneSoft('paises', 'id_pais', id);

// ======================= DEPARTAMENTOS =======================
export const getDepartamentosByPais = async (id_pais: number) => {
    const { data, error } = await supabase.from('departamentos').select('*').eq('id_pais', id_pais).eq('eliminado', false);
    if (error) throw new Error(error.message);
    return data;
};
export const createDepartamento = (data: any) => createOne('departamentos', data);
export const updateDepartamento = (id: number, data: any) => updateOne('departamentos', 'id_departamento', id, data);
export const deleteDepartamento = (id: number) => deleteOneSoft('departamentos', 'id_departamento', id);

// ======================= MUNICIPIOS =======================
export const getMunicipiosByDepartamento = async (id_departamento: number) => {
    const { data, error } = await supabase.from('municipios').select('*').eq('id_departamento', id_departamento).eq('eliminado', false);
    if (error) throw new Error(error.message);
    return data;
};
export const createMunicipio = (data: any) => createOne('municipios', data);
export const updateMunicipio = (id: number, data: any) => updateOne('municipios', 'id_municipio', id, data);
export const deleteMunicipio = (id: number) => deleteOneSoft('municipios', 'id_municipio', id);

// ======================= COMUNIDADES =======================
export const getComunidadesByMunicipio = async (id_municipio: number) => {
    const { data, error } = await supabase.from('comunidades').select('*').eq('id_municipio', id_municipio).eq('eliminado', false);
    if (error) throw new Error(error.message);
    return data;
};
export const createComunidad = (data: any) => createOne('comunidades', data);
export const updateComunidad = (id: number, data: any) => updateOne('comunidades', 'id_comunidad', id, data);
export const deleteComunidad = (id: number) => deleteOneSoft('comunidades', 'id_comunidad', id);

// ======================= ESCOLARIDADES =======================
export const getEscolaridades = () => getAll('escolaridades');
export const createEscolaridad = (data: any) => createOne('escolaridades', data);
export const updateEscolaridad = (id: number, data: any) => updateOne('escolaridades', 'id_escolaridad', id, data);
export const deleteEscolaridad = (id: number) => deleteOneSoft('escolaridades', 'id_escolaridad', id);

// ======================= PERIODOS DE CENSO =======================
export const getPeriodos = () => getAll('periodos_censo');
export const createPeriodo = (data: any) => createOne('periodos_censo', data);
export const updatePeriodo = (id: number, data: any) => updateOne('periodos_censo', 'id_periodo', id, data);
export const deletePeriodo = (id: number) => deleteOneSoft('periodos_censo', 'id_periodo', id);
