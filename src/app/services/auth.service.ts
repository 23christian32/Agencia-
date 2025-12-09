import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, BehaviorSubject } from 'rxjs';
import { tap } from 'rxjs/operators';

export interface Usuario {
    id: number;
    nombre_usuario: string;
    correo?: string;
    nombre?: string;
    apellido?: string;
    edad?: number;
    telefono?: string;
    rol: 'admin' | 'usuario';
}

export interface AuthResponse {
    exito: boolean;
    usuario?: Usuario;
    mensaje?: string;
    sessionId?: string;
}

@Injectable({
    providedIn: 'root'
})
export class AuthService {
    private apiUrl = 'http://localhost:3000/api/auth';
    private usuarioActualSubject = new BehaviorSubject<Usuario | null>(null);
    public usuarioActual$ = this.usuarioActualSubject.asObservable();

    constructor(private http: HttpClient) {
        // Verificar sesion existente
        this.verificarSesion();
    }

    private verificarSesion(): void {
        const userData = localStorage.getItem('usuarioActual');
        if (userData) {
            try {
                const user = JSON.parse(userData);
                this.usuarioActualSubject.next(user);
            } catch (e) {
                localStorage.removeItem('usuarioActual');
            }
        }
    }

    iniciarSesion(nombre_usuario: string, contrasena: string): Observable<AuthResponse> {
        return this.http.post<AuthResponse>(`${this.apiUrl}/login`, { nombre_usuario, contrasena })
            .pipe(
                tap(response => {
                    if (response.exito && response.usuario) {
                        localStorage.setItem('usuarioActual', JSON.stringify(response.usuario));
                        if (response.sessionId) {
                            localStorage.setItem('sessionId', response.sessionId);
                        }
                        this.usuarioActualSubject.next(response.usuario);
                    }
                })
            );
    }

    registrarse(datos: any): Observable<AuthResponse> {
        return this.http.post<AuthResponse>(`${this.apiUrl}/registro`, datos);
    }

    cerrarSesion(): void {
        localStorage.removeItem('usuarioActual');
        localStorage.removeItem('sessionId');
        this.usuarioActualSubject.next(null);
    }

    obtenerUsuarioActual(): Usuario | null {
        return this.usuarioActualSubject.value;
    }

    estaAutenticado(): boolean {
        return this.usuarioActualSubject.value !== null;
    }

    esAdmin(): boolean {
        const user = this.usuarioActualSubject.value;
        return user?.rol === 'admin';
    }
}
