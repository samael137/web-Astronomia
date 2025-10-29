import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms'; // ← IMPORTAR

@Component({
  selector: 'app-contacto',
  standalone: true,
  imports: [FormsModule], // ← AGREGAR AQUÍ
  templateUrl: './contacto.html',
  styleUrl: './contacto.css'
})
export class Contacto {
  formData = {
    nombre: '',
    telefono: '',
    correo: '',
    mensaje: ''
  };

  onSubmit() {
    console.log('Formulario enviado:', this.formData);
    alert('¡Gracias por tu mensaje! Te responderemos pronto.');
    
    // Limpiar formulario
    this.formData = {
      nombre: '',
      telefono: '',
      correo: '',
      mensaje: ''
    };
  }
}