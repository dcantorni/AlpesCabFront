import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ApiService } from '../../services/api.service';
import { Usuario } from '../../models/usuario.model';
import { Servicio } from '../../models/servicio.model';
import { ErrorHelper } from '../../services/error-helper';

@Component({
  selector: 'app-rfc1-user-history',
  imports: [FormsModule, CommonModule],
  template: `
    <div class="card shadow-sm">
      <div class="card-header bg-secondary text-white">
        <h3 class="mb-0"><i class="bi bi-clock-history"></i> RFC1: Histórico de Servicios por Usuario</h3>
      </div>
      <div class="card-body">
        <div class="mb-3">
          <label class="form-label fw-bold">Seleccionar Usuario</label>
          <select class="form-select" [(ngModel)]="selectedUsuarioId" name="usuario" (change)="loadHistorico()">
            <option value="">Seleccione un usuario...</option>
            <option *ngFor="let user of usuarios" [value]="user.id">
              {{ user.nombre }} ({{ user.cedula }})
            </option>
          </select>
        </div>
        
        <button class="btn btn-primary" (click)="loadHistorico()" [disabled]="!selectedUsuarioId || loading">
          <span *ngIf="loading" class="spinner-border spinner-border-sm me-2"></span>
          {{ loading ? 'Consultando...' : 'Consultar Histórico' }}
        </button>
        
        <div *ngIf="servicios.length > 0" class="mt-4">
          <h5>Servicios Encontrados: {{ servicios.length }}</h5>
          <div class="table-responsive">
            <table class="table table-hover table-bordered">
              <thead class="table-light">
                <tr>
                  <th>ID</th>
                  <th>Tipo</th>
                  <th>Estado</th>
                  <th>Fecha</th>
                  <th>Conductor</th>
                  <th>Vehículo</th>
                  <th>Partida</th>
                  <th>Destinos</th>
                  <th>Distancia</th>
                  <th>Costo</th>
                </tr>
              </thead>
              <tbody>
                <tr *ngFor="let servicio of servicios">
                  <td><small>{{ servicio.id?.substring(0, 8) }}...</small></td>
                  <td>{{ servicio.tipoServicio }}</td>
                  <td>
                    <span class="badge" [ngClass]="{
                      'bg-success': servicio.estado === 'FINALIZADO',
                      'bg-primary': servicio.estado === 'EN_CURSO',
                      'bg-warning': servicio.estado === 'PENDIENTE',
                      'bg-danger': servicio.estado === 'CANCELADO'
                    }">
                      {{ servicio.estado }}
                    </span>
                  </td>
                  <td>{{ servicio.fecha | date:'short' }}</td>
                  <td><small>{{ servicio.conductorId.substring(0, 8) || 'N/A' }}...</small></td>
                  <td>{{ servicio.vehiculoPlaca }}</td>
                  <td>{{ servicio.puntos.partida.direccion || 'N/A' }}</td>
                  <td>
                    <ul class="list-unstyled mb-0">
                      <li *ngFor="let dest of servicio.puntos.destinos">
                        <small>{{ dest.direccion }}</small>
                      </li>
                    </ul>
                  </td>
                  <td>{{ servicio.viaje?.distancia || 'N/A' }} km</td>
                  <td>{{ servicio.viaje?.costo ? (servicio.viaje?.costo | currency:'COP':'symbol-narrow':'1.0-0') : 'N/A' }}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
        
        <div *ngIf="message" class="alert alert-dismissible fade show mt-3" 
             [ngClass]="{'alert-danger': error, 'alert-info': !error}">
          {{ message }}
          <button type="button" class="btn-close" (click)="message = ''" aria-label="Close"></button>
        </div>
      </div>
    </div>
  `,
  styles: []
})
export class Rfc1UserHistoryComponent implements OnInit {
  usuarios: Usuario[] = [];
  selectedUsuarioId = '';
  servicios: Servicio[] = [];
  loading = false;
  message = '';
  error = false;

  constructor(private apiService: ApiService) { }

  ngOnInit() {
    this.loadUsuarios();
  }

  loadUsuarios() {
    this.apiService.obtenerUsuariosServicio().subscribe({
      next: (usuarios) => {
        this.usuarios = usuarios;
      },
      error: (error) => {
        console.error('Error al cargar usuarios:', error);
      }
    });
  }

  loadHistorico() {
    if (!this.selectedUsuarioId) return;

    this.loading = true;
    this.message = '';
    this.error = false;
    this.servicios = [];

    this.apiService.consultarHistoricoUsuario(this.selectedUsuarioId).subscribe({
      next: (servicios) => {
        this.loading = false;
        this.servicios = servicios;
        if (servicios.length === 0) {
          this.message = 'No se encontraron servicios para este usuario';
        }
      },
      error: (error) => {
        this.loading = false;
        this.error = true;
        this.message = ErrorHelper.getErrorMessage(error);
      }
    });
  }
}
