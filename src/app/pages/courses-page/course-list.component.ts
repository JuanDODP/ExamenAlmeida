import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CourseService } from '../../core/services/course.service';
import { CourseFormComponent } from './course-form.component';
import { Course } from '../../core/models/course.model';

@Component({
  selector: 'app-course-list',
  standalone: true,
  imports: [CommonModule, CourseFormComponent],
  template: `
    <div class="course-container">
      <h2>Gestión de Cursos - EduUTVT</h2>
      <button (click)="newCourse()">+ Nuevo Curso</button>

      <app-course-form 
        *ngIf="editing"
        [course]="editing" 
        (saved)="onSave($event)" 
        (cancelled)="cancel()">
      </app-course-form>

      <table *ngIf="service.count() > 0" class="courses-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Nombre</th>
            <th>Duración (hrs)</th>
            <th>Nivel</th>
            <th>Cuatrimestre</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          <tr *ngFor="let course of service.courses()">
            <td>{{ course.id }}</td>
            <td>{{ course.name }}</td>
            <td>{{ course.duration }}</td>
            <td>{{ course.level }}</td>
            <td>{{ course.quarter }}</td>
            <td>
              <button (click)="edit(course)">Editar</button>
              <button (click)="remove(course.id)">Eliminar</button>
            </td>
          </tr>
        </tbody>
      </table>

      <p *ngIf="service.count() === 0">No hay cursos registrados.</p>
    </div>
  `,
  styles: [`
    .course-container { padding: 1rem; }
    button { margin: .25rem; }
    .courses-table { width: 100%; border-collapse: collapse; margin-top: 1rem; }
    .courses-table th, .courses-table td { border: 1px solid #ccc; padding: .5rem; text-align: left; }
    .courses-table th { background-color: #f0f0f0; }
  `]
})
export class CourseListComponent {
  editing: Course | null = null;

  constructor(public service: CourseService) {}

  newCourse() { this.editing = { id: '', name: '', duration: 1, level: 'Básico', quarter: 1 }; }

  edit(course: Course) { this.editing = { ...course }; }

  cancel() { this.editing = null; }

  onSave(course: Course) {
    if (!course.id) course.id = this.service.genId();
    if (this.service.findById(course.id)) this.service.update(course);
    else this.service.add(course);
    this.editing = null;
  }

  remove(id: string) {
    if (confirm('¿Eliminar curso?')) this.service.remove(id);
  }
}
