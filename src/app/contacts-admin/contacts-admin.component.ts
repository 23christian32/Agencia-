import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService, Contacto } from '../services/api.service';

@Component({
    selector: 'app-contacts-admin',
    standalone: true,
    imports: [CommonModule],
    templateUrl: './contacts-admin.component.html',
    styleUrl: './contacts-admin.component.css'
})
export class ContactsAdminComponent implements OnInit {
    private apiService = inject(ApiService);
    contactos: Contacto[] = [];
    cargando = true;

    ngOnInit() {
        this.cargarContactos();
    }

    cargarContactos() {
        this.cargando = true;
        this.apiService.obtenerContactos().subscribe({
            next: (data: Contacto[]) => {
                this.contactos = data;
                this.cargando = false;
            },
            error: (err: unknown) => {
                console.error('Error cargando contactos', err);
                this.cargando = false;
            }
        });
    }

    eliminarContacto(id: number, nombre: string) {
        if (confirm(`¿Estás seguro de que deseas eliminar el mensaje de "${nombre}"?`)) {
            this.apiService.eliminarContacto(id).subscribe({
                next: () => {
                    this.cargarContactos();
                    alert('¡Mensaje eliminado exitosamente!');
                },
                error: (err: unknown) => {
                    console.error('Error eliminando contacto', err);
                    alert('Error al eliminar el mensaje. Por favor intenta de nuevo.');
                }
            });
        }
    }

    formatearFecha(fecha?: string): string {
        if (!fecha) return 'N/A';
        const date = new Date(fecha);
        return date.toLocaleDateString('es-ES', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    }
}
