import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../services/auth.service';

@Component({
    selector: 'app-navbar',
    standalone: true,
    imports: [CommonModule, RouterLink, RouterLinkActive],
    templateUrl: './navbar.component.html',
    styleUrl: './navbar.component.css'
})
export class NavbarComponent {
    isMenuOpen = false;
    usuarioActual$;

    constructor(
        private router: Router,
        public authService: AuthService
    ) {
        this.usuarioActual$ = this.authService.usuarioActual$;
        this.router.events.subscribe(() => {
            this.isMenuOpen = false;
        });
    }

    toggleMenu() {
        this.isMenuOpen = !this.isMenuOpen;
    }

    cerrarSesion() {
        this.authService.cerrarSesion();
        this.router.navigate(['/login']);
    }
}
