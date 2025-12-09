import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Vehiculo {
    id?: number;
    marca: string;
    modelo: string;
    anio: number;
    precio: number;
    imagen_url: string;
    descripcion: string;
    especificaciones: string;
}

export interface Contacto {
    id?: number;
    nombre: string;
    correo: string;
    telefono?: string;
    asunto?: string;
    interes?: string;
    mensaje: string;
    creado_en?: string;
}

@Injectable({
    providedIn: 'root'
})
export class ApiService {
    private http = inject(HttpClient);
    private apiUrl = 'http://localhost:3000/api';

    obtenerVehiculos(): Observable<Vehiculo[]> {
        return this.http.get<Vehiculo[]>(`${this.apiUrl}/vehiculos`);
    }

    obtenerVehiculo(id: number): Observable<Vehiculo> {
        return this.http.get<Vehiculo>(`${this.apiUrl}/vehiculos/${id}`);
    }

    agregarVehiculo(vehiculo: Omit<Vehiculo, 'id'>): Observable<Vehiculo> {
        return this.http.post<Vehiculo>(`${this.apiUrl}/vehiculos`, vehiculo);
    }

    actualizarVehiculo(id: number, vehiculo: Omit<Vehiculo, 'id'>): Observable<Vehiculo> {
        return this.http.put<Vehiculo>(`${this.apiUrl}/vehiculos/${id}`, vehiculo);
    }

    eliminarVehiculo(id: number): Observable<any> {
        return this.http.delete(`${this.apiUrl}/vehiculos/${id}`);
    }

    enviarContacto(contacto: Contacto): Observable<any> {
        return this.http.post(`${this.apiUrl}/contactos`, contacto);
    }

    obtenerContactos(): Observable<Contacto[]> {
        return this.http.get<Contacto[]>(`${this.apiUrl}/contactos`);
    }

    eliminarContacto(id: number): Observable<any> {
        return this.http.delete(`${this.apiUrl}/contactos/${id}`);
    }
}
