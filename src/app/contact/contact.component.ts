import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';
import { ApiService, Contacto } from '../services/api.service';

@Component({
    selector: 'app-contact',
    standalone: true,
    imports: [CommonModule, FormsModule],
    templateUrl: './contact.component.html',
    styleUrl: './contact.component.css'
})
export class ContactComponent {
    private apiService = inject(ApiService);

    contacto: Contacto = {
        nombre: '',
        correo: '',
        telefono: '',
        asunto: '',
        interes: '',
        mensaje: ''
    };

    enviando = false;
    mensajeExito = '';
    mensajeError = '';

    enviarFormulario(form: NgForm) {
        if (form.valid) {
            this.enviando = true;
            this.apiService.enviarContacto(this.contacto).subscribe({
                next: () => {
                    this.mensajeExito = '¡Mensaje enviado con éxito!';
                    this.enviando = false;
                    form.resetForm();
                },
                error: (err: unknown) => {
                    this.mensajeError = 'Error al enviar el mensaje. Por favor intenta de nuevo.';
                    this.enviando = false;
                    console.error(err);
                }
            });
        }
    }
}
