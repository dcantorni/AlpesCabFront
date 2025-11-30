import { Routes } from '@angular/router';
import { HomeComponent } from './components/home/home';
import { Rf1RegisterUserComponent } from './components/rf1-register-user/rf1-register-user';
import { Rf2RegisterDriverComponent } from './components/rf2-register-driver/rf2-register-driver';
import { Rf3RegisterVehicleComponent } from './components/rf3-register-vehicle/rf3-register-vehicle';
import { Rf4RegisterAvailabilityComponent } from './components/rf4-register-availability/rf4-register-availability';
import { Rf5ModifyAvailabilityComponent } from './components/rf5-modify-availability/rf5-modify-availability';
import { Rf6RequestServiceComponent } from './components/rf6-request-service/rf6-request-service';
import { Rf7RegisterTripComponent } from './components/rf7-register-trip/rf7-register-trip';
import { Rfc1UserHistoryComponent } from './components/rfc1-user-history/rfc1-user-history';
import { Rfc2TopDriversComponent } from './components/rfc2-top-drivers/rfc2-top-drivers';
import { Rfc3ServiceStatsComponent } from './components/rfc3-service-stats/rfc3-service-stats';

export const routes: Routes = [
    { path: '', component: HomeComponent },
    { path: 'rf1-registrar-usuario', component: Rf1RegisterUserComponent },
    { path: 'rf2-registrar-conductor', component: Rf2RegisterDriverComponent },
    { path: 'rf3-registrar-vehiculo', component: Rf3RegisterVehicleComponent },
    { path: 'rf4-registrar-disponibilidad', component: Rf4RegisterAvailabilityComponent },
    { path: 'rf5-modificar-disponibilidad', component: Rf5ModifyAvailabilityComponent },
    { path: 'rf6-solicitar-servicio', component: Rf6RequestServiceComponent },
    { path: 'rf7-registrar-viaje', component: Rf7RegisterTripComponent },
    { path: 'rfc1-historico-usuario', component: Rfc1UserHistoryComponent },
    { path: 'rfc2-top-conductores', component: Rfc2TopDriversComponent },
    { path: 'rfc3-estadisticas-servicios', component: Rfc3ServiceStatsComponent },
];
