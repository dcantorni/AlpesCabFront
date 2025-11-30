import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  imports: [RouterLink],
  template: `
    <div class="jumbotron">
      <h1 class="display-4">Bienvenido a ALPESCAB</h1>
      <p class="lead">Sistema de Gestión de Servicios de Transporte Compartido</p>
      <hr class="my-4">
      <p>Seleccione una opción del menú superior para comenzar.</p>
      
      <div class="row mt-4">
        <div class="col-md-6">
          <div class="card">
            <div class="card-body">
              <h5 class="card-title">Requerimientos Funcionales</h5>
              <ul class="list-unstyled">
                <li><a routerLink="/rf1-registrar-usuario">RF1: Registrar Usuario de Servicios</a></li>
                <li><a routerLink="/rf2-registrar-conductor">RF2: Registrar Usuario Conductor</a></li>
                <li><a routerLink="/rf3-registrar-vehiculo">RF3: Registrar Vehículo</a></li>
                <li><a routerLink="/rf4-registrar-disponibilidad">RF4: Registrar Disponibilidad</a></li>
                <li><a routerLink="/rf5-modificar-disponibilidad">RF5: Modificar Disponibilidad</a></li>
                <li><a routerLink="/rf6-solicitar-servicio">RF6: Solicitar Servicio</a></li>
                <li><a routerLink="/rf7-registrar-viaje">RF7: Registrar Viaje</a></li>
              </ul>
            </div>
          </div>
        </div>
        
        <div class="col-md-6">
          <div class="card">
            <div class="card-body">
              <h5 class="card-title">Requerimientos de Consulta</h5>
              <ul class="list-unstyled">
                <li><a routerLink="/rfc1-historico-usuario">RFC1: Histórico de Servicios por Usuario</a></li>
                <li><a routerLink="/rfc2-top-conductores">RFC2: Top 20 Conductores</a></li>
                <li><a routerLink="/rfc3-estadisticas-servicios">RFC3: Estadísticas de Servicios</a></li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .jumbotron {
      padding: 2rem 1rem;
      margin-bottom: 2rem;
      background-color: #e9ecef;
      border-radius: 0.3rem;
    }
    .card {
      margin-bottom: 20px;
    }
    a {
      padding: 5px 0;
      display: block;
    }
  `]
})
export class HomeComponent {
}
