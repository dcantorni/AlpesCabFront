import { HttpErrorResponse } from '@angular/common/http';

export class ErrorHelper {
    static getErrorMessage(error: any): string {
        if (error instanceof HttpErrorResponse) {
            if (typeof error.error === 'string') {
                return error.error;
            }
            if (error.error && typeof error.error.message === 'string') {
                return error.error.message;
            }
            if (error.status === 0) {
                return 'No se pudo conectar con el servidor. Verifique que el backend esté ejecutándose.';
            }
            return `Error del servidor (${error.status}): ${error.statusText || 'Desconocido'}`;
        }

        if (typeof error === 'string') {
            return error;
        }

        return 'Ocurrió un error inesperado.';
    }
}
