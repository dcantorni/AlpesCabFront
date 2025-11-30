import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ApiService } from '../../services/api.service';
import { Usuario, MedioPago } from '../../models/usuario.model';

@Component({
  selector: 'app-rf1-register-user',
  imports: [FormsModule, CommonModule],
  template: `
    <div class="card shadow-sm">
      <div class="card-header bg-primary text-white">
        <h3 class="mb-0"><i class="bi bi-person-plus"></i> RF1: Registrar Usuario de Servicios</h3>
      </div>
      <div class="card-body">
        <form (ngSubmit)="onSubmit()" #userForm="ngForm">
          <div class="row">
            <div class="col-md-6 mb-3">
              <label class="form-label fw-bold">Nombre Completo *</label>
              <input type="text" class="form-control" [(ngModel)]="usuario.nombre" name="nombre" required>
            </div>
            
            <div class="col-md-6 mb-3">
              <label class="form-label fw-bold">Correo Electrónico *</label>
              <input type="email" class="form-control" [(ngModel)]="usuario.correo" name="correo" required>
            </div>
          </div>
          
          <div class="row">
            <div class="col-md-6 mb-3">
              <label class="form-label fw-bold">Número de Celular *</label>
              <input type="text" class="form-control" [(ngModel)]="usuario.celular" name="celular" required>
            </div>
            
            <div class="col-md-6 mb-3">
              <label class="form-label fw-bold">Número de Cédula *</label>
              <input type="text" class="form-control" [(ngModel)]="usuario.cedula" name="cedula" required>
            </div>
          </div>
          
          <hr class="my-4">
          <h5 class="mb-3"><i class="bi bi-credit-card"></i> Información de Tarjeta de Crédito (Opcional)</h5>
          
          <div class="mb-3">
            <label class="form-label">Número de Tarjeta</label>
            <input type="text" class="form-control" [(ngModel)]="medioPago.numTarjeta" name="numTarjeta" placeholder="1234 5678 9012 3456">
          </div>
          
          <div class="mb-3">
            <label class="form-label">Nombre en la Tarjeta</label>
            <input type="text" class="form-control" [(ngModel)]="medioPago.nombreTarjeta" name="nombreTarjeta" placeholder="JUAN PEREZ">
          </div>
          
          <div class="row">
            <div class="col-md-6">
              <div class="mb-3">
                <label class="form-label">Fecha de Vencimiento (MM/AA)</label>
                <input type="text" class="form-control" [(ngModel)]="medioPago.vencimiento" name="vencimiento" placeholder="12/25">
              </div>
            </div>
            <div class="col-md-6">
              <div class="mb-3">
                <label class="form-label">Código de Seguridad (CVV)</label>
                <input type="text" class="form-control" [(ngModel)]="medioPago.cvv" name="cvv" maxlength="3" placeholder="123">
              </div>
            </div>
          </div>
          
          <div class="d-grid gap-2 mt-4">
            <button type="submit" class="btn btn-primary btn-lg" [disabled]="!userForm.valid || loading">
              <span *ngIf="loading" class="spinner-border spinner-border-sm me-2"></span>
              {{ loading ? 'Registrando...' : 'Registrar Usuario' }}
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
          <div class="modal-header bg-success text-white">
            <h5 class="modal-title"><i class="bi bi-check-circle"></i> Usuario Registrado Exitosamente</h5>
            <button type="button" class="btn-close btn-close-white" (click)="closeModal()"></button>
          </div>
          <div class="modal-body">
            <div class="text-center mb-3">
              <div class="text-success" style="font-size: 4rem;">
                <i class="bi bi-check-circle-fill"></i>
              </div>
            </div>
            <div *ngIf="registeredUser">
              <p class="lead text-center">El usuario ha sido registrado correctamente</p>
              <div class="card bg-light">
                <div class="card-body">
                  <p class="mb-2"><strong>Nombre:</strong> {{ registeredUser.nombre }}</p>
                  <p class="mb-2"><strong>Correo:</strong> {{ registeredUser.correo }}</p>
                  <p class="mb-2"><strong>Cédula:</strong> {{ registeredUser.cedula }}</p>
                  <p class="mb-0"><strong>ID:</strong> <code>{{ registeredUser.id }}</code></p>
                </div>
              </div>
            </div>
          </div>
          <div class="modal-footer">
            <button type="button" class="btn btn-success" (click)="closeModal()">Aceptar</button>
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
export class Rf1RegisterUserComponent {
  usuario: Usuario = {
    nombre: '',
    correo: '',
    celular: '',
    cedula: '',
    roles: ['SERVICIO']
  };

  medioPago: MedioPago = {
    numTarjeta: '',
    nombreTarjeta: '',
    vencimiento: '',
    cvv: ''
  };

  loading = false;
  message = '';
  success = false;
  registeredUser: Usuario | null = null;
  showModal = false;

  constructor(private apiService: ApiService) { }

  onSubmit() {
    this.loading = true;
    this.message = '';
    this.registeredUser = null;

    // Include credit card info if provided
    if (this.medioPago.numTarjeta) {
      this.usuario.medioPago = this.medioPago;
    }

    this.apiService.registrarUsuarioServicio(this.usuario).subscribe({
      next: (response) => {
        this.loading = false;
        this.success = true;
        this.registeredUser = response;
        this.showModal = true;
        this.resetForm();
      },
      error: (error) => {
        this.loading = false;
        this.success = false;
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
    return `Error al registrar usuario (${error.status || 'desconocido'})`;
  }

  closeModal() {
    this.showModal = false;
  }

  resetForm() {
    this.usuario = {
      nombre: '',
      correo: '',
      celular: '',
      cedula: '',
      roles: ['SERVICIO']
    };
    this.medioPago = {
      numTarjeta: '',
      nombreTarjeta: '',
      vencimiento: '',
      cvv: ''
    };
  }
}
