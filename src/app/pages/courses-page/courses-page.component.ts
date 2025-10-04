import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CourseListComponent } from './course-list.component';

@Component({
  selector: 'app-courses-page',
  standalone: true,
  imports: [CommonModule, CourseListComponent],
  templateUrl: './courses-page.component.html'
})
export class CoursesPageComponent {}
