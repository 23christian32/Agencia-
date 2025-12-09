import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { ApiService, Vehiculo } from '../services/api.service';

@Component({
    selector: 'app-car-form',
    standalone: true,
    imports: [CommonModule, FormsModule, RouterLink],
    templateUrl: './car-form.component.html',
    styleUrl: './car-form.component.css'
})
export class CarFormComponent {
    private apiService = inject(ApiService);
    private router = inject(Router);

    vehiculo: Omit<Vehiculo, 'id'> = {
        marca: '',
        modelo: '',
        anio: new Date().getFullYear(),
        precio: 0,
        imagen_url: '',
        descripcion: '',
        especificaciones: ''
    };

    enviando = false;

    enviarFormulario(form: NgForm) {
        if (form.valid) {
            this.enviando = true;
            this.apiService.agregarVehiculo(this.vehiculo).subscribe({
                next: () => {
                    this.router.navigate(['/admin']);
                },
                error: (err: unknown) => {
                    console.error('Error agregando vehículo', err);
                    this.enviando = false;
                }
            });
        }
    }
}
