export interface Punto {
    direccion: string;
    ciudad: string;
    latitud: number;
    longitud: number;
}

export interface PuntoServicio {
    partida: Punto;
    destinos: Punto[];
}

export interface Viaje {
    inicio: Date;
    fin: Date;
    distancia: number;
    costo: number;
}

export interface Servicio {
    id?: string;
    usuarioId: string;
    conductorId: string;
    vehiculoPlaca: string;
    tipoServicio: string;
    puntos: PuntoServicio;
    estado: string; // PENDIENTE, EN_CURSO, FINALIZADO, CANCELADO
    viaje?: Viaje;
    fecha: Date;
}
