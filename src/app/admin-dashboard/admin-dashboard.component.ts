import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { ApiService, Vehiculo } from '../services/api.service';

@Component({
    selector: 'app-admin-dashboard',
    standalone: true,
    imports: [CommonModule, FormsModule],
    templateUrl: './admin-dashboard.component.html',
    styleUrl: './admin-dashboard.component.css'
})
export class AdminDashboardComponent implements OnInit {
    private apiService = inject(ApiService);
    vehiculos: Vehiculo[] = [];
    mostrarFormulario = false;
    enviando = false;
    editandoVehiculo: Vehiculo | null = null;
    nuevoVehiculo: Omit<Vehiculo, 'id'> = {
        marca: '',
        modelo: '',
        anio: new Date().getFullYear(),
        precio: 0,
        imagen_url: '',
        descripcion: '',
        especificaciones: ''
    };

    ngOnInit() {
        this.cargarVehiculos();
    }

    cargarVehiculos() {
        this.apiService.obtenerVehiculos().subscribe({
            next: (data: Vehiculo[]) => this.vehiculos = data,
            error: (err: unknown) => console.error('Error cargando vehículos', err)
        });
    }

    alternarFormulario() {
        this.mostrarFormulario = !this.mostrarFormulario;
        if (!this.mostrarFormulario) {
            this.resetearFormulario();
        }
    }

    resetearFormulario() {
        this.editandoVehiculo = null;
        this.nuevoVehiculo = {
            marca: '',
            modelo: '',
            anio: new Date().getFullYear(),
            precio: 0,
            imagen_url: '',
            descripcion: '',
            especificaciones: ''
        };
    }

    editarVehiculo(vehiculo: Vehiculo) {
        this.editandoVehiculo = vehiculo;
        this.nuevoVehiculo = {
            marca: vehiculo.marca,
            modelo: vehiculo.modelo,
            anio: vehiculo.anio,
            precio: vehiculo.precio,
            imagen_url: vehiculo.imagen_url,
            descripcion: vehiculo.descripcion,
            especificaciones: vehiculo.especificaciones
        };
        this.mostrarFormulario = true;
        // Scroll to form
        setTimeout(() => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }, 100);
    }

    eliminarVehiculo(id: number, nombre: string) {
        if (confirm(`¿Estás seguro de que deseas eliminar "${nombre}"?`)) {
            this.apiService.eliminarVehiculo(id).subscribe({
                next: () => {
                    this.cargarVehiculos();
                    alert('¡Vehículo eliminado exitosamente!');
                },
                error: (err: unknown) => {
                    console.error('Error eliminando vehículo', err);
                    alert('Error al eliminar el vehículo. Por favor intenta de nuevo.');
                }
            });
        }
    }

    enviarFormulario() {
        this.enviando = true;

        if (this.editandoVehiculo) {
            // Actualizar vehiculo existente
            this.apiService.actualizarVehiculo(this.editandoVehiculo.id!, this.nuevoVehiculo).subscribe({
                next: () => {
                    this.enviando = false;
                    this.mostrarFormulario = false;
                    this.resetearFormulario();
                    this.cargarVehiculos();
                    alert('¡Vehículo actualizado exitosamente!');
                },
                error: (err: unknown) => {
                    this.enviando = false;
                    console.error('Error actualizando vehículo', err);
                    alert('Error al actualizar el vehículo. Por favor intenta de nuevo.');
                }
            });
        } else {
            // Agregar nuevo vehiculo
            this.apiService.agregarVehiculo(this.nuevoVehiculo).subscribe({
                next: () => {
                    this.enviando = false;
                    this.mostrarFormulario = false;
                    this.resetearFormulario();
                    this.cargarVehiculos();
                    alert('¡Vehículo agregado exitosamente!');
                },
                error: (err: unknown) => {
                    this.enviando = false;
                    console.error('Error agregando vehículo', err);
                    alert('Error al agregar el vehículo. Por favor intenta de nuevo.');
                }
            });
        }
    }
}
