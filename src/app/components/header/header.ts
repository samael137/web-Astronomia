import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-header',
  standalone: true,  // ← ESTA LÍNEA ES ESENCIAL
  imports: [CommonModule, RouterLink, RouterLinkActive],
  templateUrl: './header.html',  // ← USA EL NOMBRE QUE TENGAS
  styleUrl: './header.css'       // ← USA EL NOMBRE QUE TENGAS
})
export class Header {
  menuAbierto = false;
  submenuAbierto: string | null = null;

  toggleMenu() {
    this.menuAbierto = !this.menuAbierto;
  }

  abrirSubmenu(submenu: string) {
    this.submenuAbierto = submenu;
  }

  cerrarSubmenu() {
    this.submenuAbierto = null;
  }
}