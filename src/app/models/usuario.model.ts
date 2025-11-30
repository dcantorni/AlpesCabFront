export interface MedioPago {
  numTarjeta: string;
  nombreTarjeta: string;
  vencimiento: string;
  cvv: string;
}

export interface Vehiculo {
  marca: string;
  modelo: number; // Changed from string to number
  placa: string;
  ciudadPlaca: string; // Changed from ciudadExpedicion
  tipo: string;
  capacidad: number;
  nivel?: string; // Optional, only for PASAJEROS
}

export interface Usuario {
  id?: string;
  nombre: string;
  correo: string;
  celular: string;
  cedula: string;
  roles: string[];
  medioPago?: MedioPago;
  vehiculos?: Vehiculo[];
}
