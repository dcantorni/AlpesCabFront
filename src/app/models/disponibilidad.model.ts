export interface FranjaHoraria {
    inicio: string; // HH:MM
    fin: string; // HH:MM
}

export interface Disponibilidad {
    id?: string;
    conductorId: string;
    vehiculoPlaca: string;
    dia: string;
    franjas: FranjaHoraria[];
    tipoServicio: string[];
}
