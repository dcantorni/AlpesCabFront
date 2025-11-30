import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ApiService } from '../../services/api.service';
import { Usuario } from '../../models/usuario.model';
import { ErrorHelper } from '../../services/error-helper';

@Component({
    selector: 'app-rf2-register-driver',
    imports: [FormsModule, CommonModule],
    template: `
    <div class="card shadow-sm">
      <div class="card-header bg-success text-white">
        <h3 class="mb-0"><i class="bi bi-person-badge"></i> RF2: Registrar Conductor</h3>
      </div>
      <div class="card-body">
        <form (ngSubmit)="onSubmit()" #driverForm="ngForm">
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
          
          <div class="alert alert-light border mt-2">
            <i class="bi bi-info-circle"></i> Nota: El conductor se registrará inicialmente sin vehículo asignado. Use RF3 para registrar un vehículo.
          </div>
          
          <div class="d-grid gap-2 mt-4">
            <button type="submit" class="btn btn-success btn-lg" [disabled]="!driverForm.valid || loading">
              <span *ngIf="loading" class="spinner-border spinner-border-sm me-2"></span>
              {{ loading ? 'Registrando...' : 'Registrar Conductor' }}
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
            <h5 class="modal-title"><i class="bi bi-check-circle"></i> Conductor Registrado Exitosamente</h5>
            <button type="button" class="btn-close btn-close-white" (click)="closeModal()"></button>
          </div>
          <div class="modal-body">
            <div class="text-center mb-3">
              <div class="text-success" style="font-size: 4rem;">
                <i class="bi bi-check-circle-fill"></i>
              </div>
            </div>
            <div *ngIf="registeredUser">
              <p class="lead text-center">El conductor ha sido registrado correctamente</p>
              <div class="card bg-light">
                <div class="card-body">
                  <p class="mb-2"><strong>Nombre:</strong> {{ registeredUser.nombre }}</p>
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
export class Rf2RegisterDriverComponent {
    usuario: Usuario = {
        nombre: '',
        correo: '',
        celular: '',
        cedula: '',
        roles: ['CONDUCTOR']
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

        this.apiService.registrarUsuarioConductor(this.usuario).subscribe({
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
                this.message = ErrorHelper.getErrorMessage(error);
            }
        });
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
            roles: ['CONDUCTOR']
        };
    }
}
