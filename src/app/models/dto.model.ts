import { Usuario } from './usuario.model';

export interface TopConductor {
    conductor: Usuario;
    totalServicios: number;
}

export interface EstadisticaServicioNivel {
    categoria: string;
    cantidad: number;
    porcentaje: number;
}
