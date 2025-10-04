import { Component, Input, Output, EventEmitter } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Course } from '../../core/models/course.model';

@Component({
  selector: 'app-course-form',
  standalone: true,
  imports: [FormsModule, CommonModule],
  template: `
    <form (ngSubmit)="save()" class="form-card">
      <h3>{{ course?.id ? 'Editar Curso' : 'Nuevo Curso' }}</h3>

      <label>Nombre:</label>
      <input [(ngModel)]="local.name" name="name" required />

      <label>Duración (horas):</label>
      <input type="number" [(ngModel)]="local.duration" name="duration" min="1" required />
      <small *ngIf="local.duration < 1" style="color:red">Debe ser mayor que 0</small>

      <label>Nivel:</label>
      <select [(ngModel)]="local.level" name="level">
        <option>Básico</option>
        <option>Intermedio</option>
        <option>Avanzado</option>
      </select>

      <label>Cuatrimestre:</label>
      <input type="number" [(ngModel)]="local.quarter" name="quarter" min="1" required />
      <small *ngIf="local.quarter < 1" style="color:red">Debe ser mayor que 0</small>

      <div class="buttons">
        <button type="submit" [disabled]="local.duration < 1 || local.quarter < 1">
          {{ course?.id ? 'Actualizar' : 'Guardar' }}
        </button>
        <button type="button" (click)="cancel()">Cancelar</button>
      </div>
    </form>
  `,
  styles: [`
    .form-card { border: 1px solid #ccc; padding: 1rem; border-radius: 8px; width: 300px; margin-bottom: 1rem; }
    .buttons { margin-top: 1rem; display: flex; gap: .5rem; }
    small { display: block; margin-bottom: .5rem; }
  `]
})
export class CourseFormComponent {
  @Input() course: Course | null = null;
  @Output() saved = new EventEmitter<Course>();
  @Output() cancelled = new EventEmitter<void>();

  local: Course = { id: '', name: '', duration: 1, level: 'Básico', quarter: 1 };

  ngOnChanges() {
    if (this.course) this.local = { ...this.course };
    else this.local = { id: '', name: '', duration: 1, level: 'Básico', quarter: 1 };
  }

  save() { 
    if(this.local.duration < 1 || this.local.quarter < 1) return; // validación
    this.saved.emit({ ...this.local }); 
  }

  cancel() { this.cancelled.emit(); }
}
