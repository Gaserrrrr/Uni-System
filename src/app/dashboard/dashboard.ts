import { Component } from '@angular/core';
import { Navbar } from '../navbar/navbar';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router'; // <-- add this
import { AuthService } from '../auth.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, Navbar, RouterModule], // <-- include RouterModule
  templateUrl: './dashboard.html',
  styleUrls: ['./dashboard.css']
})
export class Dashboard {
  username = '';
  gpa = 3.2;
  registeredCourses: { name: string, tasks: string[] }[] = [];

  constructor(private auth: AuthService) {
    this.username = this.auth.username;

    const courseNames = this.auth.getRegisteredCourses();
    this.registeredCourses = courseNames.map(c => ({
      name: c,
      tasks: [] // placeholder tasks
    }));
  }
}
