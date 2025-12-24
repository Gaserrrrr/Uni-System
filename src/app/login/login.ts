import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../auth.service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrls: ['./login.css']
})
export class Login {
  username = '';
  password = '';
  error = '';

  constructor(private auth: AuthService, private router: Router) {}

  login() {
    if (this.username.trim() === '' || this.password.trim() === '') {
      this.error = 'Please enter username and password';
      return;
    }

    this.auth.login(this.username);
    this.router.navigateByUrl('/dashboard');
  }
}
