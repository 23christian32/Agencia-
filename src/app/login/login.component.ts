import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../services/auth.service';

@Component({
    selector: 'app-login',
    standalone: true,
    imports: [CommonModule, FormsModule, RouterLink],
    templateUrl: './login.component.html',
    styleUrl: './login.component.css'
})
export class LoginComponent {
    nombre_usuario = '';
    contrasena = '';
    correo = '';
    nombre = '';
    apellido = '';
    edad: number | null = null;
    telefono = '';

    esModoRegistro = false;
    mensajeError = '';
    cargando = false;
    mostrarContrasena = false;

    constructor(
        private authService: AuthService,
        private router: Router
    ) { }

    alternarModo() {
        this.esModoRegistro = !this.esModoRegistro;
        this.mensajeError = '';
        this.contrasena = '';
    }

    alternarVisibilidadContrasena() {
        this.mostrarContrasena = !this.mostrarContrasena;
    }

    enviarFormulario() {
        this.mensajeError = '';

        if (this.esModoRegistro) {
            if (!this.nombre || !this.apellido || !this.correo || !this.edad || !this.telefono || !this.contrasena) {
                this.mensajeError = 'Por favor completa todos los campos requeridos';
                return;
            }
            this.registrarse();
        } else {
            if (!this.nombre_usuario || !this.contrasena) {
                this.mensajeError = 'Por favor ingresa usuario y contraseña';
                return;
            }
            this.iniciarSesion();
        }
    }

    private iniciarSesion() {
        this.cargando = true;
        this.authService.iniciarSesion(this.nombre_usuario, this.contrasena).subscribe({
            next: (respuesta) => {
                if (respuesta.exito && respuesta.usuario) {
                    if (respuesta.usuario.rol === 'admin') {
                        this.router.navigate(['/admin']);
                    } else {
                        this.router.navigate(['/']);
                    }
                } else {
                    this.mensajeError = respuesta.mensaje || 'Error al iniciar sesión';
                    this.cargando = false;
                }
            },
            error: (error) => {
                this.mensajeError = error.error?.mensaje || 'Error al conectar con el servidor';
                this.cargando = false;
            }
        });
    }

    private registrarse() {
        this.cargando = true;
        const datosRegistro = {
            nombre_usuario: this.nombre_usuario, // Opcional, backend lo genera si vacio
            contrasena: this.contrasena,
            correo: this.correo,
            nombre: this.nombre,
            apellido: this.apellido,
            edad: this.edad,
            telefono: this.telefono
        };

        this.authService.registrarse(datosRegistro).subscribe({
            next: (respuesta) => {
                if (respuesta.exito) {
                    this.mensajeError = '';
                    this.esModoRegistro = false;
                    this.contrasena = '';
                    // Auto-login o pedir login
                    alert('Registro exitoso. Por favor inicia sesión.');
                    this.alternarModo(); // Volver a login
                    this.cargando = false;
                } else {
                    this.mensajeError = respuesta.mensaje || 'Error al registrarse';
                    this.cargando = false;
                }
            },
            error: (error) => {
                this.mensajeError = error.error?.mensaje || 'Error al conectar con el servidor';
                this.cargando = false;
            }
        });
    }
}
