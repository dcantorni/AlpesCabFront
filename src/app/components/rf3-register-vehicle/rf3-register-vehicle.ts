import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ApiService } from '../../services/api.service';
import { Usuario, Vehiculo } from '../../models/usuario.model';
import { ErrorHelper } from '../../services/error-helper';

@Component({
  selector: 'app-rf3-register-vehicle',
  imports: [FormsModule, CommonModule],
  template: `
    <div class="card shadow-sm">
      <div class="card-header bg-warning text-dark">
        <h3 class="mb-0"><i class="bi bi-truck"></i> RF3: Registrar Vehículo para Conductor</h3>
      </div>
      <div class="card-body">
        <form (ngSubmit)="onSubmit()" #vehicleForm="ngForm">
          <div class="mb-4">
            <label class="form-label fw-bold">Cédula del Conductor *</label>
            <select class="form-select form-select-lg" [(ngModel)]="selectedCedula" name="cedula" required>
              <option value="">Seleccione un conductor...</option>
              <option *ngFor="let conductor of conductores" [value]="conductor.cedula">
                {{ conductor.nombre }} ({{ conductor.cedula }})
              </option>
            </select>
          </div>
          
          <hr class="my-4">
          <h5 class="mb-3"><i class="bi bi-info-circle"></i> Información del Vehículo</h5>
          
          <div class="row">
            <div class="col-md-6 mb-3">
              <label class="form-label fw-bold">Tipo de Vehículo *</label>
              <select class="form-select" [(ngModel)]="vehiculo.tipo" name="tipo" required>
                <option value="">Seleccione...</option>
                <option value="CARRO">🚗 Carro</option>
                <option value="CAMIONETA">🚙 Camioneta</option>
                <option value="MOTOCICLETA">🏍️ Motocicleta</option>
              </select>
            </div>
            
             <div class="col-md-6 mb-3">
              <label class="form-label fw-bold">Placa *</label>
              <input type="text" class="form-control" [(ngModel)]="vehiculo.placa" name="placa" required placeholder="ABC123">
            </div>
          </div>
          
          <div class="row">
            <div class="col-md-6 mb-3">
              <label class="form-label fw-bold">Marca *</label>
              <input type="text" class="form-control" [(ngModel)]="vehiculo.marca" name="marca" required placeholder="Toyota, Mazda, etc.">
            </div>
            
            <div class="col-md-6 mb-3">
              <label class="form-label fw-bold">Modelo (Año) *</label>
              <input type="number" class="form-control" [(ngModel)]="vehiculo.modelo" name="modelo" required placeholder="2020" min="1900" max="2100">
            </div>
          </div>
          
          <div class="row">
            <div class="col-md-6 mb-3">
              <label class="form-label fw-bold">Ciudad de Placa *</label>
              <input type="text" class="form-control" [(ngModel)]="vehiculo.ciudadPlaca" name="ciudadPlaca" required placeholder="Bogotá, Medellín, etc.">
            </div>
            
            <div class="col-md-6 mb-3">
              <label class="form-label fw-bold">Capacidad de Pasajeros *</label>
              <input type="number" class="form-control" [(ngModel)]="vehiculo.capacidad" name="capacidad" required min="1" max="20" placeholder="1-20">
            </div>
          </div>

          <div class="row">
            <div class="col-md-6 mb-3">
              <label class="form-label">Nivel (para transporte de pasajeros)</label>
              <select class="form-select" [(ngModel)]="vehiculo.nivel" name="nivel">
                <option value="">No aplica / Seleccione...</option>
                <option value="ESTANDAR">⭐ Estándar</option>
                <option value="CONFORT">⭐⭐ Confort</option>
                <option value="LARGE">⭐⭐⭐ Large</option>
              </select>
            </div>
          </div>
          
          <div class="d-grid gap-2 mt-4">
            <button type="submit" class="btn btn-warning btn-lg" [disabled]="!vehicleForm.valid || loading">
              <span *ngIf="loading" class="spinner-border spinner-border-sm me-2"></span>
              {{ loading ? 'Registrando...' : 'Registrar Vehículo' }}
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

    <!-- Modal de Confirmación -->
    <div class="modal fade" [class.show]="showModal" [style.display]="showModal ? 'block' : 'none'" tabindex="-1">
      <div class="modal-dialog modal-dialog-centered">
        <div class="modal-content">
          <div class="modal-header bg-warning text-dark">
            <h5 class="modal-title"><i class="bi bi-check-circle"></i> Vehículo Registrado Exitosamente</h5>
            <button type="button" class="btn-close" (click)="closeModal()"></button>
          </div>
          <div class="modal-body">
            <div class="text-center mb-3">
              <div class="text-warning" style="font-size: 4rem;">
                <i class="bi bi-check-circle-fill"></i>
              </div>
            </div>
            <div *ngIf="registeredConductor">
              <p class="lead text-center">El vehículo ha sido registrado correctamente</p>
              <div class="card bg-light">
                <div class="card-body">
                  <p class="mb-2"><strong>Conductor:</strong> {{ registeredConductor.nombre }}</p>
                  <p class="mb-2"><strong>Vehículos registrados:</strong> {{ registeredConductor.vehiculos?.length || 0 }}</p>
                  <div *ngIf="registeredConductor.vehiculos && registeredConductor.vehiculos.length > 0">
                    <hr>
                    <p class="mb-1"><strong>Último vehículo:</strong></p>
                    <div class="bg-white p-2 rounded">
                      <p class="mb-1"><small><strong>Placa:</strong> {{ registeredConductor.vehiculos[registeredConductor.vehiculos.length - 1].placa }}</small></p>
                      <p class="mb-0"><small><strong>Tipo:</strong> {{ registeredConductor.vehiculos[registeredConductor.vehiculos.length - 1].tipo }}</small></p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div class="modal-footer">
            <button type="button" class="btn btn-warning" (click)="closeModal()">Aceptar</button>
          </div>
        </div>
      </div>
    </div>
    <div class="modal-backdrop fade" [class.show]="showModal" *ngIf="showModal"></div>
  `,
  styles: [`
    .modal.show { display: block !important; }
    .modal-backdrop.show { opacity: 0.5; }
  `]
})
export class Rf3RegisterVehicleComponent implements OnInit {
  conductores: Usuario[] = [];
  selectedCedula = '';

  vehiculo: Vehiculo = {
    tipo: '',
    marca: '',
    modelo: 2024,
    placa: '',
    ciudadPlaca: '',
    capacidad: 4,
    nivel: ''
  };

  loading = false;
  message = '';
  success = false;
  registeredConductor: Usuario | null = null;
  showModal = false;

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

  onSubmit() {
    this.loading = true;
    this.message = '';
    this.registeredConductor = null;

    // Clean up optional fields
    if (!this.vehiculo.nivel) {
      delete this.vehiculo.nivel;
    }

    this.apiService.registrarVehiculo(this.selectedCedula, this.vehiculo).subscribe({
      next: (response) => {
        this.loading = false;
        this.success = true;
        this.registeredConductor = response;
        this.showModal = true;
        this.resetForm();
      },
      error: (error) => {
        this.loading = false;
        this.success = false;
        this.message = ErrorHelper.getErrorMessage(error);
      }
    });
  }

  closeModal() {
    this.showModal = false;
  }

  resetForm() {
    this.selectedCedula = '';
    this.vehiculo = {
      tipo: '',
      marca: '',
      modelo: 2024,
      placa: '',
      ciudadPlaca: '',
      capacidad: 4,
      nivel: ''
    };
  }
}
