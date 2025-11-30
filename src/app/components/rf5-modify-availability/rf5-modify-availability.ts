import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ApiService } from '../../services/api.service';
import { Usuario } from '../../models/usuario.model';
import { Disponibilidad } from '../../models/disponibilidad.model';
import { ErrorHelper } from '../../services/error-helper';

@Component({
  selector: 'app-rf5-modify-availability',
  imports: [FormsModule, CommonModule],
  template: `
    <div class="card shadow-sm">
      <div class="card-header bg-warning text-dark">
        <h3 class="mb-0"><i class="bi bi-pencil-square"></i> RF5: Modificar Disponibilidad</h3>
      </div>
      <div class="card-body">
        <div class="mb-4">
          <label class="form-label fw-bold">Seleccionar Conductor</label>
          <select class="form-select" [(ngModel)]="selectedConductorId" (change)="loadDisponibilidades()">
            <option value="">Seleccione un conductor...</option>
            <option *ngFor="let conductor of conductores" [value]="conductor.id">
              {{ conductor.nombre }} ({{ conductor.cedula }})
            </option>
          </select>
        </div>

        <div *ngIf="loadingDisponibilidades" class="text-center my-3">
          <div class="spinner-border text-warning" role="status">
            <span class="visually-hidden">Cargando...</span>
          </div>
        </div>

        <div *ngIf="disponibilidades.length > 0" class="list-group mb-4">
          <button *ngFor="let disp of disponibilidades" 
                  type="button" 
                  class="list-group-item list-group-item-action" 
                  [class.active]="selectedDisponibilidad?.id === disp.id"
                  (click)="selectDisponibilidad(disp)">
            <div class="d-flex w-100 justify-content-between">
              <h5 class="mb-1">{{ disp.dia }}</h5>
              <small>{{ disp.vehiculoPlaca }}</small>
            </div>
            <p class="mb-1">
              <span *ngFor="let franja of disp.franjas" class="badge bg-secondary me-1">
                {{ franja.inicio }} - {{ franja.fin }}
              </span>
            </p>
            <small>{{ disp.tipoServicio.join(', ') }}</small>
          </button>
        </div>

        <div *ngIf="selectedConductorId && disponibilidades.length === 0 && !loadingDisponibilidades" class="alert alert-info">
          Este conductor no tiene disponibilidades registradas.
        </div>

        <hr *ngIf="selectedDisponibilidad">

        <form *ngIf="selectedDisponibilidad" (ngSubmit)="onSubmit()" #modifyForm="ngForm">
          <h5 class="mb-3">Editar Disponibilidad Seleccionada</h5>
          
          <div class="mb-3">
            <label class="form-label fw-bold">Día</label>
            <select class="form-select" [(ngModel)]="selectedDisponibilidad.dia" name="dia" required>
              <option value="LUNES">Lunes</option>
              <option value="MARTES">Martes</option>
              <option value="MIERCOLES">Miércoles</option>
              <option value="JUEVES">Jueves</option>
              <option value="VIERNES">Viernes</option>
              <option value="SABADO">Sábado</option>
              <option value="DOMINGO">Domingo</option>
            </select>
          </div>

          <div class="mb-3">
            <label class="form-label fw-bold">Franjas Horarias</label>
            <div *ngFor="let franja of selectedDisponibilidad.franjas; let i = index" class="row mb-2 align-items-end">
              <div class="col-md-5">
                <input type="time" class="form-control" [(ngModel)]="franja.inicio" [name]="'inicio_' + i" required>
              </div>
              <div class="col-md-5">
                <input type="time" class="form-control" [(ngModel)]="franja.fin" [name]="'fin_' + i" required>
              </div>
              <div class="col-md-2">
                <button type="button" class="btn btn-outline-danger w-100" (click)="removeFranja(i)" [disabled]="selectedDisponibilidad.franjas.length === 1">
                  <i class="bi bi-trash"></i>
                </button>
              </div>
            </div>
            <button type="button" class="btn btn-sm btn-secondary mt-2" (click)="addFranja()">
              <i class="bi bi-plus-circle"></i> Agregar Franja
            </button>
          </div>

          <div class="d-flex gap-2 mt-4">
            <button type="submit" class="btn btn-warning flex-grow-1" [disabled]="!modifyForm.valid || loading">
              <span *ngIf="loading" class="spinner-border spinner-border-sm me-2"></span>
              {{ loading ? 'Guardando...' : 'Guardar Cambios' }}
            </button>
            <button type="button" class="btn btn-danger" (click)="deleteDisponibilidad()" [disabled]="loading">
              <i class="bi bi-trash"></i> Eliminar
            </button>
          </div>
        </form>
        
        <div *ngIf="message" class="alert alert-dismissible fade show mt-3" 
             [ngClass]="{'alert-success': success, 'alert-danger': !success}">
          <strong>{{ success ? '¡Éxito!' : 'Error' }}</strong> {{ message }}
          <button type="button" class="btn-close" (click)="message = ''" aria-label="Close"></button>
        </div>
      </div>
    </div>
  `,
  styles: []
})
export class Rf5ModifyAvailabilityComponent implements OnInit {
  conductores: Usuario[] = [];
  selectedConductorId = '';
  disponibilidades: Disponibilidad[] = [];
  selectedDisponibilidad: Disponibilidad | null = null;

  loading = false;
  loadingDisponibilidades = false;
  message = '';
  success = false;

  constructor(private apiService: ApiService) { }

  ngOnInit() {
    this.loadConductors();
  }

  loadConductors() {
    this.apiService.obtenerConductores().subscribe({
      next: (conductores) => {
        this.conductores = conductores;
      },
      error: (error) => {
        console.error('Error al cargar conductores:', error);
      }
    });
  }

  loadDisponibilidades() {
    if (!this.selectedConductorId) {
      this.disponibilidades = [];
      this.selectedDisponibilidad = null;
      return;
    }

    this.loadingDisponibilidades = true;
    this.selectedDisponibilidad = null;
    this.message = '';

    this.apiService.obtenerDisponibilidadesPorConductor(this.selectedConductorId).subscribe({
      next: (data) => {
        this.disponibilidades = data;
        this.loadingDisponibilidades = false;
      },
      error: (error) => {
        this.loadingDisponibilidades = false;
        console.error('Error al cargar disponibilidades:', error);
      }
    });
  }

  selectDisponibilidad(disp: Disponibilidad) {
    // Clone object to avoid modifying the list directly before saving
    this.selectedDisponibilidad = JSON.parse(JSON.stringify(disp));
    this.message = '';
  }

  addFranja() {
    if (this.selectedDisponibilidad) {
      this.selectedDisponibilidad.franjas.push({ inicio: '', fin: '' });
    }
  }

  removeFranja(index: number) {
    if (this.selectedDisponibilidad && this.selectedDisponibilidad.franjas.length > 1) {
      this.selectedDisponibilidad.franjas.splice(index, 1);
    }
  }

  onSubmit() {
    if (!this.selectedDisponibilidad || !this.selectedDisponibilidad.id) return;

    this.loading = true;
    this.message = '';
    this.success = false;

    this.apiService.modificarDisponibilidad(this.selectedDisponibilidad.id, this.selectedDisponibilidad).subscribe({
      next: (response) => {
        this.loading = false;
        this.success = true;
        this.message = 'Disponibilidad modificada exitosamente';
        this.loadDisponibilidades(); // Reload list
      },
      error: (error) => {
        this.loading = false;
        this.success = false;
        this.message = ErrorHelper.getErrorMessage(error);
      }
    });
  }

  deleteDisponibilidad() {
    if (!this.selectedDisponibilidad || !this.selectedDisponibilidad.id) return;

    if (!confirm('¿Está seguro de eliminar esta disponibilidad?')) return;

    this.loading = true;
    this.message = '';

    this.apiService.eliminarDisponibilidad(this.selectedDisponibilidad.id).subscribe({
      next: () => {
        this.loading = false;
        this.success = true;
        this.message = 'Disponibilidad eliminada exitosamente';
        this.loadDisponibilidades();
      },
      error: (error) => {
        this.loading = false;
        this.success = false;
        this.message = ErrorHelper.getErrorMessage(error);
      }
    });
  }
}
