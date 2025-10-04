import { Injectable, signal } from '@angular/core';
import { Course } from '../models/course.model';

@Injectable({ providedIn: 'root' })
export class CourseService {
  private _courses = signal<Course[]>(this.load());

  courses() {
    return this._courses();
  }

  count() {
    return this._courses().length;
  }

  findById(id: string) {
    return this._courses().find(c => c.id === id) || null;
  }

  add(course: Course) {
    this._courses.set([...this._courses(), course]);
    this.save();
  }

  update(course: Course) {
    const updated = this._courses().map(c => c.id === course.id ? course : c);
    this._courses.set(updated);
    this.save();
  }

  remove(id: string) {
    const filtered = this._courses().filter(c => c.id !== id);
    this._courses.set(filtered);
    this.save();
  }

  genId() {
    return Math.random().toString(36).substring(2, 9);
  }

  private save() {
    localStorage.setItem('courses', JSON.stringify(this._courses()));
  }

  private load(): Course[] {
    const data = localStorage.getItem('courses');
    return data ? JSON.parse(data) : [];
  }
}
