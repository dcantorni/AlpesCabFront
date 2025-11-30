import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ApiService } from '../../services/api.service';
import { Usuario } from '../../models/usuario.model';
import { Disponibilidad } from '../../models/disponibilidad.model';
import { ErrorHelper } from '../../services/error-helper';

@Component({
  selector: 'app-rf4-register-availability',
  imports: [FormsModule, CommonModule],
  template: `
    <div class="card shadow-sm">
      <div class="card-header bg-primary text-white">
        <h3 class="mb-0"><i class="bi bi-calendar-plus"></i> RF4: Registrar Disponibilidad de Conductor</h3>
      </div>
      <div class="card-body">
        <form (ngSubmit)="onSubmit()" #availForm="ngForm">
          <div class="mb-3">
            <label class="form-label fw-bold">Conductor *</label>
            <select class="form-select" [(ngModel)]="disponibilidad.conductorId" name="conductorId" required (change)="onConductorChange()">
              <option value="">Seleccione un conductor...</option>
              <option *ngFor="let conductor of conductores" [value]="conductor.id">
                {{ conductor.nombre }} ({{ conductor.cedula }})
              </option>
            </select>
          </div>
          
          <div class="mb-3" *ngIf="vehiculosDisponibles.length > 0">
            <label class="form-label fw-bold">Vehículo *</label>
            <select class="form-select" [(ngModel)]="disponibilidad.vehiculoPlaca" name="vehiculoPlaca" required>
              <option value="">Seleccione un vehículo...</option>
              <option *ngFor="let vehiculo of vehiculosDisponibles" [value]="vehiculo.placa">
                {{ vehiculo.marca }} {{ vehiculo.modelo }} - {{ vehiculo.placa }}
              </option>
            </select>
          </div>
          
          <div class="mb-3">
            <label class="form-label fw-bold">Día *</label>
            <select class="form-select" [(ngModel)]="disponibilidad.dia" name="dia" required>
              <option value="">Seleccione...</option>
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
            <label class="form-label fw-bold">Tipo de Servicio *</label>
            <div class="card p-3 bg-light">
              <div class="form-check">
                <input type="checkbox" class="form-check-input" value="PASAJEROS" (change)="onServiceTypeChange($event)" id="checkPasajeros">
                <label class="form-check-label" for="checkPasajeros">Transporte de Pasajeros</label>
              </div>
              <div class="form-check">
                <input type="checkbox" class="form-check-input" value="DOMICILIOS" (change)="onServiceTypeChange($event)" id="checkDomicilios">
                <label class="form-check-label" for="checkDomicilios">Entrega de Comida</label>
              </div>
              <div class="form-check">
                <input type="checkbox" class="form-check-input" value="MERCANCIAS" (change)="onServiceTypeChange($event)" id="checkMercancias">
                <label class="form-check-label" for="checkMercancias">Transporte de Mercancías</label>
              </div>
            </div>
          </div>
          
          <hr>
          <h5 class="mb-3"><i class="bi bi-clock"></i> Franjas Horarias</h5>
          <div *ngFor="let franja of disponibilidad.franjas; let i = index" class="row mb-2 align-items-end">
            <div class="col-md-5">
              <label class="form-label">Hora Inicio (HH:MM)</label>
              <input type="time" class="form-control" [(ngModel)]="franja.inicio" [name]="'inicio_' + i" required>
            </div>
            <div class="col-md-5">
              <label class="form-label">Hora Fin (HH:MM)</label>
              <input type="time" class="form-control" [(ngModel)]="franja.fin" [name]="'fin_' + i" required>
            </div>
            <div class="col-md-2">
              <button type="button" class="btn btn-outline-danger w-100" (click)="removeFranja(i)" [disabled]="disponibilidad.franjas.length === 1">
                <i class="bi bi-trash"></i>
              </button>
            </div>
          </div>
          
          <button type="button" class="btn btn-secondary mb-4" (click)="addFranja()">
            <i class="bi bi-plus-circle"></i> Agregar Franja
          </button>
          
          <div class="d-grid gap-2">
            <button type="submit" class="btn btn-primary btn-lg" [disabled]="!availForm.valid || loading || disponibilidad.tipoServicio.length === 0 || disponibilidad.franjas.length === 0">
              <span *ngIf="loading" class="spinner-border spinner-border-sm me-2"></span>
              {{ loading ? 'Registrando...' : 'Registrar Disponibilidad' }}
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
export class Rf4RegisterAvailabilityComponent implements OnInit {
  conductores: Usuario[] = [];
  vehiculosDisponibles: any[] = [];

  disponibilidad: Disponibilidad = {
    conductorId: '',
    vehiculoPlaca: '',
    dia: '',
    franjas: [{ inicio: '', fin: '' }],
    tipoServicio: []
  };

  loading = false;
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

  onConductorChange() {
    const conductor = this.conductores.find(c => c.id === this.disponibilidad.conductorId);
    if (conductor && conductor.vehiculos) {
      this.vehiculosDisponibles = conductor.vehiculos;
    } else {
      this.vehiculosDisponibles = [];
    }
    this.disponibilidad.vehiculoPlaca = '';
  }

  onServiceTypeChange(event: any) {
    const value = event.target.value;
    if (event.target.checked) {
      this.disponibilidad.tipoServicio.push(value);
    } else {
      const index = this.disponibilidad.tipoServicio.indexOf(value);
      if (index > -1) {
        this.disponibilidad.tipoServicio.splice(index, 1);
      }
    }
  }

  addFranja() {
    this.disponibilidad.franjas.push({ inicio: '', fin: '' });
  }

  removeFranja(index: number) {
    if (this.disponibilidad.franjas.length > 1) {
      this.disponibilidad.franjas.splice(index, 1);
    }
  }

  onSubmit() {
    this.loading = true;
    this.message = '';
    this.success = false;

    this.apiService.registrarDisponibilidad(this.disponibilidad).subscribe({
      next: (response) => {
        this.loading = false;
        this.success = true;
        this.message = 'Disponibilidad registrada exitosamente';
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
    this.disponibilidad = {
      conductorId: '',
      vehiculoPlaca: '',
      dia: '',
      franjas: [{ inicio: '', fin: '' }],
      tipoServicio: []
    };
    this.vehiculosDisponibles = [];
    // Reset checkboxes manually if needed or rely on form reset
    const checkboxes = document.querySelectorAll('input[type="checkbox"]');
    checkboxes.forEach((cb: any) => cb.checked = false);
  }
}
