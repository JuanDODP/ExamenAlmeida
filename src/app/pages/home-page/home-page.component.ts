import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-home-page',
  standalone: true,
  imports: [CommonModule],
  template: `
    <h1>Bienvenidos a la UTVT</h1>
    <p>Gestión de cursos en línea llamada
EduUTVT.</p>
  `
})
export class HomePageComponent {}
