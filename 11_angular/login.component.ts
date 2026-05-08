// login.component.ts
import { Component } from '@angular/core';
import { AuthService } from './auth.service';

@Component({
  selector: 'app-login',
  template: `
    <h2>Login</h2>
    <input [(ngModel)]="email"    placeholder="Email"><br>
    <input [(ngModel)]="password" type="password" placeholder="Password"><br>
    <button (click)="login()">Login</button>
    <p>{{ msg }}</p>
  `
})
export class LoginComponent {
  email = ''; password = ''; msg = '';

  constructor(private auth: AuthService) {}

  login() {
    let user = this.auth.login(this.email, this.password);
    this.msg = user ? 'Welcome ' + user.name : 'Invalid credentials';
  }
}
