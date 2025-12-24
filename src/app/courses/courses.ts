import { Component } from '@angular/core';
import { Navbar } from '../navbar/navbar';
import { CommonModule } from '@angular/common';
import { AuthService } from '../auth.service';

@Component({
  selector: 'app-courses',
  standalone: true,
  imports: [CommonModule, Navbar],
  templateUrl: './courses.html',
  styleUrls: ['./courses.css']
})
export class Courses {
  gpa = 3.2;
   availableCourses = [
    'Web Design',
    'Math 2',
    'Intro software engineering',
    'Software development 2',
    'Introduction to interaction design',
    'Workshop ',
    'User -centerd design ',
    'Mechanics A',
    'Mechanics B',
    'Math 3',
    'Data structures and algorithms',
    'Math 4',
  ];

  selectedCourses: string[] = [];
  registeredCourses: string[] = [];
  error = '';
  submitted = false;

  constructor(private auth: AuthService) {
    this.registeredCourses = this.auth.getRegisteredCourses();
    if (this.registeredCourses.length > 0) this.submitted = true;
  }

  // Max courses allowed based on GPA
  get maxCourses() {
    if (this.gpa >= 3.0) return 7;
    if (this.gpa >= 2.0) return 6;
    if (this.gpa < 2.0) return 5;
    return 2;
  }


  toggleSelection(course: string) {
    if (this.selectedCourses.includes(course)) {
      this.selectedCourses = this.selectedCourses.filter(c => c !== course);
      this.error = '';
    } else {
      if (this.selectedCourses.length >= this.maxCourses) {
        this.error = `You have reached the maximum of ${this.maxCourses} courses!`;
        alert(this.error);
        return;
      }
      this.selectedCourses.push(course);
      this.error = '';
    }
  }

  submitSemester() {
    if (this.selectedCourses.length === 0) {
      this.error = 'Please select at least one course before submitting';
      return;
    }
    this.registeredCourses = [...this.selectedCourses];
    this.auth.saveRegisteredCourses(this.registeredCourses);
    this.submitted = true;
    this.error = '';
    alert('Semester submitted successfully!');
  }

  resetSemester() {
    this.selectedCourses = [];
    this.submitted = false;
    this.registeredCourses = [];
    this.auth.saveRegisteredCourses([]);
  }
  openCourse(course: string) {
  // For now, show alert. Later you can navigate to course details page
  alert(`"${course} " course details coming soon!`);
}

}
