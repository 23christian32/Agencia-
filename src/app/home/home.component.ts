import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {
  vehiculosDestacados = [
    {
      nombre: 'GT Super Sport',
      precio: '$125,000',
      imagen: 'https://images.unsplash.com/photo-1617788138017-80ad40651399?q=80&w=1000&auto=format&fit=crop',
      especificaciones: '3.8L V8 • 710 HP'
    },
    {
      nombre: 'Electric Future X',
      precio: '$89,900',
      imagen: 'https://images.unsplash.com/photo-1619767886558-efdc259cde1a?q=80&w=1000&auto=format&fit=crop',
      especificaciones: '500mi Rango • 0-60 2.9s'
    },
    {
      nombre: 'Off-Road Beast',
      precio: '$75,000',
      imagen: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?q=80&w=1000&auto=format&fit=crop',
      especificaciones: '4x4 • Turbo Diesel'
    }
  ];

  masVendidos = [
    {
      nombre: 'Mercedes-Benz C-Class',
      precio: '$45,000',
      imagen: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?q=80&w=1000&auto=format&fit=crop',
      ventas: '1,234'
    },
    {
      nombre: 'BMW X5',
      precio: '$65,000',
      imagen: 'https://images.unsplash.com/photo-1556189250-72ba954522a0?q=80&w=1000&auto=format&fit=crop',
      ventas: '987'
    },
    {
      nombre: 'Ford F-150 Raptor',
      precio: '$78,000',
      imagen: 'https://images.unsplash.com/photo-1559416523-140ddc3d238c?q=80&w=1000&auto=format&fit=crop',
      ventas: '856'
    },
    {
      nombre: 'Ducati Panigale V4',
      precio: '$24,000',
      imagen: 'https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?q=80&w=1000&auto=format&fit=crop',
      ventas: '654'
    }
  ];

  servicios = [
    { titulo: 'Garantía Premium', icon: '🛡️', descripcion: 'Cobertura completa para tu tranquilidad.' },
    { titulo: 'Soporte 24/7', icon: '📞', descripcion: 'Siempre aquí cuando nos necesites.' },
    { titulo: 'Financiamiento', icon: '💳', descripcion: 'Planes de pago flexibles a tu medida.' }
  ];
}
