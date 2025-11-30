import { Component } from '@angular/core';
import { RouterOutlet, RouterLink } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink],
  template: `
    <nav class="navbar navbar-expand-lg navbar-dark bg-dark">
      <div class="container-fluid">
        <a class="navbar-brand" routerLink="/">ALPESCAB</a>
        <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
          <span class="navbar-toggler-icon"></span>
        </button>
        <div class="collapse navbar-collapse" id="navbarNav">
          <ul class="navbar-nav">
            <li class="nav-item dropdown">
              <a class="nav-link dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown">
                Requerimientos Funcionales
              </a>
              <ul class="dropdown-menu">
                <li><a class="dropdown-item" routerLink="/rf1-registrar-usuario">RF1: Registrar Usuario</a></li>
                <li><a class="dropdown-item" routerLink="/rf2-registrar-conductor">RF2: Registrar Conductor</a></li>
                <li><a class="dropdown-item" routerLink="/rf3-registrar-vehiculo">RF3: Registrar Vehículo</a></li>
                <li><a class="dropdown-item" routerLink="/rf4-registrar-disponibilidad">RF4: Registrar Disponibilidad</a></li>
                <li><a class="dropdown-item" routerLink="/rf5-modificar-disponibilidad">RF5: Modificar Disponibilidad</a></li>
                <li><a class="dropdown-item" routerLink="/rf6-solicitar-servicio">RF6: Solicitar Servicio</a></li>
                <li><a class="dropdown-item" routerLink="/rf7-registrar-viaje">RF7: Registrar Viaje</a></li>
              </ul>
            </li>
            <li class="nav-item dropdown">
              <a class="nav-link dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown">
                Requerimientos de Consulta
              </a>
              <ul class="dropdown-menu">
                <li><a class="dropdown-item" routerLink="/rfc1-historico-usuario">RFC1: Histórico de Usuario</a></li>
                <li><a class="dropdown-item" routerLink="/rfc2-top-conductores">RFC2: Top 20 Conductores</a></li>
                <li><a class="dropdown-item" routerLink="/rfc3-estadisticas-servicios">RFC3: Estadísticas de Servicios</a></li>
              </ul>
            </li>
          </ul>
        </div>
      </div>
    </nav>
    <div class="container mt-4">
      <router-outlet></router-outlet>
    </div>
  `,
  styles: [`
    .navbar {
      margin-bottom: 20px;
    }
  `]
})
export class AppComponent {
  title = 'ALPESCAB Frontend';
}
