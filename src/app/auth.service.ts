import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  username = '';

  constructor() {
    this.username = localStorage.getItem('username') || '';
  }

  // Getter for login state
  get isLoggedIn(): boolean {
    return this.username !== '';
  }

  login(username: string) {
    this.username = username;
    localStorage.setItem('username', username);
  }

  logout() {
    this.username = '';
    localStorage.removeItem('username');
  }

  getRegisteredCourses(): string[] {
    if (!this.username) return [];
    const courses = localStorage.getItem(`courses_${this.username}`);
    return courses ? JSON.parse(courses) : [];
  }

  saveRegisteredCourses(courses: string[]) {
    if (!this.username) return;
    localStorage.setItem(`courses_${this.username}`, JSON.stringify(courses));
  }
}
