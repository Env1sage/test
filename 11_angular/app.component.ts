// app.component.ts
import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  template: `
    <div class="container mt-4">
      <h1>Angular Auth App</h1>
      <div *ngIf="!isLoggedIn">
        <app-register (switchToLogin)="showLogin()"></app-register>
        <app-login (loginSuccess)="onLogin($event)"></app-login>
      </div>
      <div *ngIf="isLoggedIn">
        <h2>Welcome, {{ currentUser }}!</h2>
        <button (click)="logout()">Logout</button>
      </div>
    </div>
  `
})
export class AppComponent {
  isLoggedIn = false;
  currentUser = '';

  onLogin(username: string) {
    this.isLoggedIn = true;
    this.currentUser = username;
  }

  logout() {
    this.isLoggedIn = false;
    this.currentUser = '';
  }

  showLogin() {}
}
