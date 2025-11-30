import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ApiService } from '../../services/api.service';
import { EstadisticaServicioNivel } from '../../models/dto.model';

@Component({
  selector: 'app-rfc3-service-stats',
  imports: [FormsModule, CommonModule],
  template: `
    <div class="card shadow-sm">
      <div class="card-header bg-secondary text-white">
        <h3 class="mb-0"><i class="bi bi-bar-chart"></i> RFC3: Estadísticas de Servicios</h3>
      </div>
      <div class="card-body">
        <form (ngSubmit)="onSubmit()" #statsForm="ngForm" class="row g-3 align-items-end mb-4">
          <div class="col-md-4">
            <label class="form-label fw-bold">Fecha Inicio</label>
            <input type="date" class="form-control" [(ngModel)]="fechaInicio" name="fechaInicio" required>
          </div>
          
          <div class="col-md-4">
            <label class="form-label fw-bold">Fecha Fin</label>
            <input type="date" class="form-control" [(ngModel)]="fechaFin" name="fechaFin" required>
          </div>
          
          <div class="col-md-4">
            <button type="submit" class="btn btn-primary w-100" [disabled]="!statsForm.valid || loading">
              <span *ngIf="loading" class="spinner-border spinner-border-sm me-2"></span>
              {{ loading ? 'Consultando...' : 'Consultar Estadísticas' }}
            </button>
          </div>
        </form>
        
        <div *ngIf="message" class="alert alert-dismissible fade show" 
             [ngClass]="{'alert-danger': error, 'alert-info': !error}">
          {{ message }}
          <button type="button" class="btn-close" (click)="message = ''" aria-label="Close"></button>
        </div>
        
        <div *ngIf="estadisticas.length > 0" class="mt-4">
          <div class="table-responsive">
            <table class="table table-hover table-bordered">
              <thead class="table-light">
                <tr>
                  <th>Categoría / Nivel</th>
                  <th>Cantidad de Servicios</th>
                  <th>Porcentaje</th>
                  <th>Visualización</th>
                </tr>
              </thead>
              <tbody>
                <tr *ngFor="let stat of estadisticas">
                  <td>{{ stat.categoria }}</td>
                  <td>{{ stat.cantidad }}</td>
                  <td>{{ stat.porcentaje }}%</td>
                  <td style="width: 40%;">
                    <div class="progress" style="height: 20px;">
                      <div class="progress-bar bg-info" role="progressbar" 
                           [style.width]="stat.porcentaje + '%'" 
                           [attr.aria-valuenow]="stat.porcentaje" 
                           aria-valuemin="0" aria-valuemax="100">
                        {{ stat.porcentaje }}%
                      </div>
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
        
        <div *ngIf="searched && estadisticas.length === 0 && !loading && !error" class="alert alert-warning text-center">
          No se encontraron estadísticas para el rango de fechas seleccionado.
        </div>
      </div>
    </div>
  `,
  styles: []
})
export class Rfc3ServiceStatsComponent {
  fechaInicio = '';
  fechaFin = '';

  estadisticas: EstadisticaServicioNivel[] = [];

  loading = false;
  message = '';
  error = false;
  searched = false;

  constructor(private apiService: ApiService) { }

  onSubmit() {
    this.loading = true;
    this.message = '';
    this.error = false;
    this.estadisticas = [];
    this.searched = true;

    // Convert string dates to Date objects
    // Adding 'T00:00:00' to ensure local time interpretation or handle timezone issues if necessary
    // But simple new Date(string) usually works for yyyy-mm-dd
    const inicio = new Date(this.fechaInicio + 'T00:00:00');
    const fin = new Date(this.fechaFin + 'T23:59:59');

    this.apiService.obtenerEstadisticasServiciosNiveles(inicio, fin).subscribe({
      next: (stats) => {
        this.estadisticas = stats;
        this.loading = false;
      },
      error: (error) => {
        this.loading = false;
        this.error = true;
        this.message = this.getErrorMessage(error);
      }
    });
  }

  getErrorMessage(error: any): string {
    if (typeof error.error === 'string') {
      return error.error;
    }
    if (error.message) {
      return error.message;
    }
    if (error.status === 0) {
      return 'No se pudo conectar con el servidor. Verifique que el backend esté ejecutándose.';
    }
    return `Error al consultar estadísticas (${error.status || 'desconocido'})`;
  }
}
