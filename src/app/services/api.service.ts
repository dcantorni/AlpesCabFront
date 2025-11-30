import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Usuario, Vehiculo } from '../models/usuario.model';
import { Disponibilidad } from '../models/disponibilidad.model';
import { Servicio, Punto, PuntoServicio } from '../models/servicio.model';
import { TopConductor, EstadisticaServicioNivel } from '../models/dto.model';

@Injectable({
    providedIn: 'root'
})
export class ApiService {
    private baseUrl = 'http://localhost:8080/api';

    constructor(private http: HttpClient) { }

    // ============================================
    // USUARIOS
    // ============================================

    // RF1 - Registrar usuario de servicios
    registrarUsuarioServicio(usuario: Usuario): Observable<Usuario> {
        return this.http.post<Usuario>(`${this.baseUrl}/usuarios/servicio`, usuario);
    }

    // RF2 - Registrar usuario conductor
    registrarUsuarioConductor(usuario: Usuario): Observable<Usuario> {
        return this.http.post<Usuario>(`${this.baseUrl}/usuarios/conductor`, usuario);
    }

    // RF3 - Registrar vehículo para conductor
    registrarVehiculo(cedula: string, vehiculo: Vehiculo): Observable<Usuario> {
        return this.http.post<Usuario>(`${this.baseUrl}/usuarios/conductor/${cedula}/vehiculos`, vehiculo);
    }

    // Obtener todos los usuarios
    obtenerTodosLosUsuarios(): Observable<Usuario[]> {
        return this.http.get<Usuario[]>(`${this.baseUrl}/usuarios/`);
    }

    // Obtener usuarios de servicio
    obtenerUsuariosServicio(): Observable<Usuario[]> {
        return this.http.get<Usuario[]>(`${this.baseUrl}/usuarios/servicio`);
    }

    // Obtener conductores
    obtenerConductores(): Observable<Usuario[]> {
        return this.http.get<Usuario[]>(`${this.baseUrl}/usuarios/conductor`);
    }

    // Obtener usuario por ID
    obtenerUsuarioPorId(id: string): Observable<Usuario> {
        return this.http.get<Usuario>(`${this.baseUrl}/usuarios/${id}`);
    }

    // Obtener usuario por cédula
    obtenerUsuarioPorCedula(cedula: string): Observable<Usuario> {
        return this.http.get<Usuario>(`${this.baseUrl}/usuarios/cedula/${cedula}`);
    }

    // ============================================
    // DISPONIBILIDADES
    // ============================================

    // RF4 - Registrar disponibilidad
    registrarDisponibilidad(disponibilidad: Disponibilidad): Observable<Disponibilidad> {
        return this.http.post<Disponibilidad>(`${this.baseUrl}/disponibilidades`, disponibilidad);
    }

    // RF5 - Modificar disponibilidad
    modificarDisponibilidad(id: string, disponibilidad: Disponibilidad): Observable<Disponibilidad> {
        return this.http.put<Disponibilidad>(`${this.baseUrl}/disponibilidades/${id}`, disponibilidad);
    }

    // Obtener todas las disponibilidades
    obtenerTodasDisponibilidades(): Observable<Disponibilidad[]> {
        return this.http.get<Disponibilidad[]>(`${this.baseUrl}/disponibilidades`);
    }

    // Obtener disponibilidad por ID
    obtenerDisponibilidadPorId(id: string): Observable<Disponibilidad> {
        return this.http.get<Disponibilidad>(`${this.baseUrl}/disponibilidades/${id}`);
    }

    // Obtener disponibilidades por conductor
    obtenerDisponibilidadesPorConductor(conductorId: string): Observable<Disponibilidad[]> {
        return this.http.get<Disponibilidad[]>(`${this.baseUrl}/disponibilidades/conductor/${conductorId}`);
    }

    // Obtener disponibilidades por vehículo
    obtenerDisponibilidadesPorVehiculo(vehiculoPlaca: string): Observable<Disponibilidad[]> {
        return this.http.get<Disponibilidad[]>(`${this.baseUrl}/disponibilidades/vehiculo/${vehiculoPlaca}`);
    }

    // Eliminar disponibilidad
    eliminarDisponibilidad(id: string): Observable<any> {
        return this.http.delete(`${this.baseUrl}/disponibilidades/${id}`);
    }

    // ============================================
    // SERVICIOS
    // ============================================

    // RF6 - Solicitar servicio
    solicitarServicio(usuarioId: string, tipoServicio: string, puntos: { partida: Punto, destinos: Punto[] }): Observable<Servicio> {
        const params = new HttpParams()
            .set('usuarioId', usuarioId)
            .set('tipoServicio', tipoServicio);

        // Backend expects a Map<String, Object> body
        return this.http.post<Servicio>(`${this.baseUrl}/servicios/solicitar`, puntos, { params });
    }

    // RF7 - Registrar viaje (finalizar servicio)
    registrarViaje(servicioId: string, horaInicio: Date, horaFin: Date, distancia: number): Observable<Servicio> {
        // Format dates as yyyy-MM-dd'T'HH:mm:ss
        const formatDate = (date: Date) => {
            const pad = (n: number) => n < 10 ? '0' + n : n;
            return date.getFullYear() + '-' +
                pad(date.getMonth() + 1) + '-' +
                pad(date.getDate()) + 'T' +
                pad(date.getHours()) + ':' +
                pad(date.getMinutes()) + ':' +
                pad(date.getSeconds());
        };

        const params = new HttpParams()
            .set('horaInicio', formatDate(new Date(horaInicio)))
            .set('horaFin', formatDate(new Date(horaFin)))
            .set('distancia', distancia.toString());

        return this.http.put<Servicio>(`${this.baseUrl}/servicios/${servicioId}/finalizar`, null, { params });
    }

    // Iniciar servicio
    iniciarServicio(servicioId: string): Observable<Servicio> {
        return this.http.put<Servicio>(`${this.baseUrl}/servicios/${servicioId}/iniciar`, null);
    }

    // Cancelar servicio
    cancelarServicio(servicioId: string): Observable<Servicio> {
        return this.http.put<Servicio>(`${this.baseUrl}/servicios/${servicioId}/cancelar`, null);
    }

    // Obtener todos los servicios
    obtenerTodosServicios(): Observable<Servicio[]> {
        return this.http.get<Servicio[]>(`${this.baseUrl}/servicios`);
    }

    // Obtener servicio por ID
    obtenerServicioPorId(id: string): Observable<Servicio> {
        return this.http.get<Servicio>(`${this.baseUrl}/servicios/${id}`);
    }

    // RFC1 - Consultar histórico de usuario
    consultarHistoricoUsuario(usuarioId: string): Observable<Servicio[]> {
        return this.http.get<Servicio[]>(`${this.baseUrl}/servicios/historico/${usuarioId}`);
    }

    // RFC2 - Top 20 conductores
    obtenerTop20Conductores(): Observable<TopConductor[]> {
        return this.http.get<TopConductor[]>(`${this.baseUrl}/servicios/estadisticas/top-conductores`);
    }

    // RFC3 - Estadísticas de servicios y niveles por rango de fechas
    obtenerEstadisticasServiciosNiveles(fechaInicio: Date, fechaFin: Date): Observable<EstadisticaServicioNivel[]> {
        const formatDate = (date: Date) => {
            const pad = (n: number) => n < 10 ? '0' + n : n;
            return date.getFullYear() + '-' + pad(date.getMonth() + 1) + '-' + pad(date.getDate());
        };

        const params = new HttpParams()
            .set('fechaInicio', formatDate(new Date(fechaInicio)))
            .set('fechaFin', formatDate(new Date(fechaFin)));

        return this.http.get<EstadisticaServicioNivel[]>(`${this.baseUrl}/servicios/estadisticas/servicios-niveles`, { params });
    }

    // Eliminar servicio
    eliminarServicio(id: string): Observable<any> {
        return this.http.delete(`${this.baseUrl}/servicios/${id}`);
    }
}
