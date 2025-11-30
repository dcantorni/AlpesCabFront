import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService } from '../../services/api.service';
import { TopConductor } from '../../models/dto.model';
import { ErrorHelper } from '../../services/error-helper';

@Component({
  selector: 'app-rfc2-top-drivers',
  imports: [CommonModule],
  template: `
    <div class="card shadow-sm">
      <div class="card-header bg-success text-white">
        <h3 class="mb-0"><i class="bi bi-trophy"></i> RFC2: Top 20 Conductores</h3>
      </div>
      <div class="card-body">
        <div *ngIf="loading" class="text-center py-5">
          <div class="spinner-border text-primary" role="status">
            <span class="visually-hidden">Cargando...</span>
          </div>
          <p class="mt-2">Cargando ranking...</p>
        </div>

        <div *ngIf="!loading && conductores.length > 0" class="table-responsive">
          <table class="table table-hover table-bordered">
            <thead class="table-light">
              <tr>
                <th class="text-center" style="width: 80px;">#</th>
                <th>Conductor</th>
                <th>Cédula</th>
                <th>Correo</th>
                <th class="text-center">Total Servicios</th>
              </tr>
            </thead>
            <tbody>
              <tr *ngFor="let item of conductores; let i = index" [ngClass]="{'table-warning': i < 3}">
                <td class="text-center fw-bold">
                  <i *ngIf="i === 0" class="bi bi-trophy-fill text-warning"></i>
                  <i *ngIf="i === 1" class="bi bi-trophy-fill text-secondary"></i>
                  <i *ngIf="i === 2" class="bi bi-trophy-fill text-danger"></i>
                  <span *ngIf="i > 2">{{ i + 1 }}</span>
                </td>
                <td>{{ item.conductor.nombre }}</td>
                <td>{{ item.conductor.cedula }}</td>
                <td>{{ item.conductor.correo }}</td>
                <td class="text-center fw-bold fs-5">{{ item.totalServicios }}</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div *ngIf="!loading && conductores.length === 0 && !error" class="alert alert-info text-center">
          No hay datos de conductores disponibles.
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
export class Rfc2TopDriversComponent implements OnInit {
  conductores: TopConductor[] = [];
  loading = false;
  message = '';
  error = false;

  constructor(private apiService: ApiService) { }

  ngOnInit() {
    this.loadTopConductores();
  }

  loadTopConductores() {
    this.loading = true;
    this.message = '';
    this.error = false;

    this.apiService.obtenerTop20Conductores().subscribe({
      next: (conductores) => {
        this.loading = false;
        this.conductores = conductores;
      },
      error: (error) => {
        this.loading = false;
        this.error = true;
        this.message = ErrorHelper.getErrorMessage(error);
      }
    });
  }
}
