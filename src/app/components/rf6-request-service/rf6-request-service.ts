import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ApiService } from '../../services/api.service';
import { Usuario } from '../../models/usuario.model';
import { Punto } from '../../models/servicio.model';
import { ErrorHelper } from '../../services/error-helper';

@Component({
  selector: 'app-rf6-request-service',
  imports: [FormsModule, CommonModule],
  template: `
    <div class="card shadow-sm">
      <div class="card-header bg-info text-white">
        <h3 class="mb-0"><i class="bi bi-geo-alt"></i> RF6: Solicitar Servicio</h3>
      </div>
      <div class="card-body">
        <form (ngSubmit)="onSubmit()" #requestForm="ngForm">
          <div class="mb-3">
            <label class="form-label fw-bold">Usuario Solicitante *</label>
            <select class="form-select" [(ngModel)]="usuarioId" name="usuarioId" required>
              <option value="">Seleccione un usuario...</option>
              <option *ngFor="let user of usuarios" [value]="user.id">
                {{ user.nombre }} ({{ user.cedula }})
              </option>
            </select>
          </div>
          
          <div class="mb-3">
            <label class="form-label fw-bold">Tipo de Servicio *</label>
            <select class="form-select" [(ngModel)]="tipoServicio" name="tipoServicio" required>
              <option value="">Seleccione...</option>
              <option value="PASAJEROS">Transporte de Pasajeros</option>
              <option value="DOMICILIOS">Entrega de Comida</option>
              <option value="MERCANCIAS">Transporte de Mercancías</option>
            </select>
          </div>
          
          <hr>
          <h5 class="mb-3"><i class="bi bi-pin-map"></i> Punto de Partida</h5>
          <div class="row">
            <div class="col-md-6 mb-2">
              <label class="form-label">Dirección</label>
              <input type="text" class="form-control" [(ngModel)]="partida.direccion" name="partidaDireccion" required placeholder="Calle 123 # 45-67">
            </div>
            <div class="col-md-6 mb-2">
              <label class="form-label">Ciudad</label>
              <input type="text" class="form-control" [(ngModel)]="partida.ciudad" name="partidaCiudad" required placeholder="Bogotá">
            </div>
            <div class="col-md-6 mb-2">
              <label class="form-label">Latitud</label>
              <input type="number" class="form-control" [(ngModel)]="partida.latitud" name="partidaLat" required step="any">
            </div>
            <div class="col-md-6 mb-2">
              <label class="form-label">Longitud</label>
              <input type="number" class="form-control" [(ngModel)]="partida.longitud" name="partidaLon" required step="any">
            </div>
          </div>
          
          <hr>
          <h5 class="mb-3"><i class="bi bi-flag"></i> Destinos</h5>
          <div *ngFor="let destino of destinos; let i = index" class="card mb-3 bg-light">
            <div class="card-body">
              <div class="d-flex justify-content-between align-items-center mb-2">
                <h6 class="card-title mb-0">Destino {{ i + 1 }}</h6>
                <button type="button" class="btn btn-sm btn-danger" (click)="removeDestino(i)" *ngIf="destinos.length > 1">
                  <i class="bi bi-trash"></i>
                </button>
              </div>
              <div class="row">
                <div class="col-md-6 mb-2">
                  <label class="form-label">Dirección</label>
                  <input type="text" class="form-control" [(ngModel)]="destino.direccion" [name]="'destinoDireccion' + i" required>
                </div>
                <div class="col-md-6 mb-2">
                  <label class="form-label">Ciudad</label>
                  <input type="text" class="form-control" [(ngModel)]="destino.ciudad" [name]="'destinoCiudad' + i" required>
                </div>
                <div class="col-md-6 mb-2">
                  <label class="form-label">Latitud</label>
                  <input type="number" class="form-control" [(ngModel)]="destino.latitud" [name]="'destinoLat' + i" required step="any">
                </div>
                <div class="col-md-6 mb-2">
                  <label class="form-label">Longitud</label>
                  <input type="number" class="form-control" [(ngModel)]="destino.longitud" [name]="'destinoLon' + i" required step="any">
                </div>
              </div>
            </div>
          </div>
          
          <button type="button" class="btn btn-secondary mb-4" (click)="addDestino()">
            <i class="bi bi-plus-circle"></i> Agregar Destino
          </button>
          
          <div class="d-grid gap-2">
            <button type="submit" class="btn btn-info text-white btn-lg" [disabled]="!requestForm.valid || loading">
              <span *ngIf="loading" class="spinner-border spinner-border-sm me-2"></span>
              {{ loading ? 'Solicitando...' : 'Solicitar Servicio' }}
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
export class Rf6RequestServiceComponent implements OnInit {
  usuarios: Usuario[] = [];
  usuarioId = '';
  tipoServicio = '';

  partida: Punto = {
    direccion: '',
    ciudad: '',
    latitud: 4.6097,
    longitud: -74.0817
  };

  destinos: Punto[] = [{
    direccion: '',
    ciudad: '',
    latitud: 4.6097,
    longitud: -74.0817
  }];

  loading = false;
  message = '';
  success = false;

  constructor(private apiService: ApiService) { }

  ngOnInit() {
    this.loadUsuarios();
  }

  loadUsuarios() {
    this.apiService.obtenerUsuariosServicio().subscribe({
      next: (users) => {
        this.usuarios = users;
      },
      error: (error) => {
        console.error('Error al cargar usuarios:', error);
      }
    });
  }

  addDestino() {
    this.destinos.push({
      direccion: '',
      ciudad: '',
      latitud: 4.6097,
      longitud: -74.0817
    });
  }

  removeDestino(index: number) {
    if (this.destinos.length > 1) {
      this.destinos.splice(index, 1);
    }
  }

  onSubmit() {
    this.loading = true;
    this.message = '';

    const puntos = {
      partida: this.partida,
      destinos: this.destinos
    };

    this.apiService.solicitarServicio(this.usuarioId, this.tipoServicio, puntos).subscribe({
      next: (response) => {
        this.loading = false;
        this.success = true;
        this.message = 'Servicio solicitado exitosamente. ID: ' + response.id;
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
    this.usuarioId = '';
    this.tipoServicio = '';
    this.partida = {
      direccion: '',
      ciudad: '',
      latitud: 4.6097,
      longitud: -74.0817
    };
    this.destinos = [{
      direccion: '',
      ciudad: '',
      latitud: 4.6097,
      longitud: -74.0817
    }];
  }
}
