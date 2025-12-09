import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService, Vehiculo } from '../services/api.service';
import { RouterLink } from '@angular/router';

@Component({
    selector: 'app-car-catalog',
    standalone: true,
    imports: [CommonModule, RouterLink],
    templateUrl: './car-catalog.component.html',
    styleUrl: './car-catalog.component.css'
})
export class CarCatalogComponent implements OnInit {
    private apiService = inject(ApiService);
    vehiculos: Vehiculo[] = [];

    ngOnInit() {
        this.apiService.obtenerVehiculos().subscribe({
            next: (data: Vehiculo[]) => this.vehiculos = data,
            error: (err: unknown) => console.error('Error obteniendo vehículos', err)
        });
    }
}
