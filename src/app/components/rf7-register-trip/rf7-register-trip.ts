import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ApiService } from '../../services/api.service';
import { Servicio } from '../../models/servicio.model';
import { ErrorHelper } from '../../services/error-helper';

@Component({
  selector: 'app-rf7-register-trip',
  imports: [FormsModule, CommonModule],
  template: `
    <div class="card shadow-sm">
      <div class="card-header bg-primary text-white">
        <h3 class="mb-0"><i class="bi bi-check2-circle"></i> RF7: Registrar Viaje (Finalizar Servicio)</h3>
      </div>
      <div class="card-body">
        <form (ngSubmit)="onSubmit()" #tripForm="ngForm">
          <div class="mb-3">
            <label class="form-label fw-bold">Servicio en Curso *</label>
            <select class="form-select" [(ngModel)]="servicioId" name="servicioId" required (change)="onServicioChange()">
              <option value="">Seleccione un servicio...</option>
              <option *ngFor="let servicio of serviciosEnCurso" [value]="servicio.id">
                {{ servicio.fecha | date:'short' }} - {{ servicio.tipoServicio }} ({{ servicio.estado }})
              </option>
            </select>
          </div>
          
          <div *ngIf="selectedServicio" class="alert alert-info">
            <p class="mb-1"><strong>Origen:</strong> {{ selectedServicio.puntos.partida.direccion }}</p>
            <p class="mb-0"><strong>Destino(s):</strong> {{ selectedServicio.puntos.destinos.length }}</p>
          </div>
          
          <div class="row">
            <div class="col-md-6 mb-3">
              <label class="form-label fw-bold">Hora Inicio *</label>
              <input type="datetime-local" class="form-control" [(ngModel)]="horaInicio" name="horaInicio" required>
            </div>
            
            <div class="col-md-6 mb-3">
              <label class="form-label fw-bold">Hora Fin *</label>
              <input type="datetime-local" class="form-control" [(ngModel)]="horaFin" name="horaFin" required>
            </div>
          </div>
          
          <div class="mb-3">
            <label class="form-label fw-bold">Distancia Recorrida (km) *</label>
            <input type="number" class="form-control" [(ngModel)]="distancia" name="distancia" required min="0.1" step="0.1">
          </div>
          
          <div class="d-grid gap-2 mt-4">
            <button type="submit" class="btn btn-primary btn-lg" [disabled]="!tripForm.valid || loading">
              <span *ngIf="loading" class="spinner-border spinner-border-sm me-2"></span>
              {{ loading ? 'Registrando...' : 'Registrar Viaje' }}
            </button>
          </div>
        </form>
        
        <div *ngIf="message" class="alert alert-dismissible fade show mt-3" 
             [ngClass]="{'alert-success': success, 'alert-danger': !success}">
          <strong>{{ success ? '¡Éxito!' : 'Error' }}</strong> {{ message }}
          <button type="button" class="btn-close" (click)="message = ''" aria-label="Close"></button>
        </div>
        
        <div *ngIf="success && viajeRegistrado" class="mt-3 card bg-light">
          <div class="card-body">
            <h5 class="card-title text-success"><i class="bi bi-currency-dollar"></i> Viaje Finalizado</h5>
            <p class="mb-1"><strong>Costo Total:</strong> {{ viajeRegistrado.viaje?.costo | currency:'COP':'symbol-narrow':'1.0-0' }}</p>
            <p class="mb-0"><strong>Distancia:</strong> {{ viajeRegistrado.viaje?.distancia }} km</p>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: []
})
export class Rf7RegisterTripComponent implements OnInit {
  serviciosEnCurso: Servicio[] = [];
  servicioId = '';
  selectedServicio: Servicio | null = null;

  horaInicio = '';
  horaFin = '';
  distancia: number | null = null;

  loading = false;
  message = '';
  success = false;
  viajeRegistrado: Servicio | null = null;

  constructor(private apiService: ApiService) { }

  ngOnInit() {
    this.loadServiciosEnCurso();
  }

  loadServiciosEnCurso() {
    this.apiService.obtenerTodosServicios().subscribe({
      next: (servicios) => {
        this.serviciosEnCurso = servicios.filter(s => s.estado === 'EN_CURSO');
      },
      error: (error) => {
        console.error('Error al cargar servicios:', error);
      }
    });
  }

  onServicioChange() {
    this.selectedServicio = this.serviciosEnCurso.find(s => s.id === this.servicioId) || null;
    if (this.selectedServicio) {
      // Set default start time to service request time if available, or now
      const now = new Date();
      const oneHourLater = new Date(now.getTime() + 60 * 60 * 1000);

      this.horaInicio = now.toISOString().slice(0, 16);
      this.horaFin = oneHourLater.toISOString().slice(0, 16);
    }
  }

  onSubmit() {
    if (!this.distancia) return;

    this.loading = true;
    this.message = '';
    this.viajeRegistrado = null;

    const inicio = new Date(this.horaInicio);
    const fin = new Date(this.horaFin);

    this.apiService.registrarViaje(this.servicioId, inicio, fin, this.distancia).subscribe({
      next: (response) => {
        this.loading = false;
        this.success = true;
        this.message = 'Viaje registrado exitosamente';
        this.viajeRegistrado = response;
        this.loadServiciosEnCurso(); // Reload list
        this.resetForm();
      },
      error: (error) => {
        this.loading = false;
        this.success = false;
        this.message = ErrorHelper.getErrorMessage(error);
      }
    });
  }

  resetForm() {
    this.servicioId = '';
    this.selectedServicio = null;
    this.horaInicio = '';
    this.horaFin = '';
    this.distancia = null;
  }
}
