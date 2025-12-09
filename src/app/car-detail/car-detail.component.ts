import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ApiService, Vehiculo } from '../services/api.service';

@Component({
    selector: 'app-car-detail',
    standalone: true,
    imports: [CommonModule, RouterLink],
    templateUrl: './car-detail.component.html',
    styleUrl: './car-detail.component.css'
})
export class CarDetailComponent implements OnInit {
    private route = inject(ActivatedRoute);
    private apiService = inject(ApiService);

    vehiculo = signal<Vehiculo | null>(null);

    ngOnInit() {
        const id = this.route.snapshot.paramMap.get('id');
        if (id) {
            this.apiService.obtenerVehiculo(+id).subscribe({
                next: (data: Vehiculo) => this.vehiculo.set(data),
                error: (err: unknown) => console.error('Error obteniendo vehículo', err)
            });
        }
    }
}
