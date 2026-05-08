// register.component.ts
import { Component } from '@angular/core';
import { AuthService } from './auth.service';

@Component({
  selector: 'app-register',
  template: `
    <h2>Register</h2>
    <input [(ngModel)]="name"     placeholder="Name"><br>
    <input [(ngModel)]="email"    placeholder="Email"><br>
    <input [(ngModel)]="password" type="password" placeholder="Password"><br>
    <button (click)="register()">Register</button>
    <p>{{ msg }}</p>
  `
})
export class RegisterComponent {
  name = ''; email = ''; password = ''; msg = '';

  constructor(private auth: AuthService) {}

  register() {
    if (this.auth.register(this.name, this.email, this.password))
      this.msg = 'Registered!';
    else
      this.msg = 'Email already exists.';
  }
}
