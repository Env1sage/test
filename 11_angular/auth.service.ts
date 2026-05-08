// auth.service.ts
import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private users: any[] = [];

  register(name: string, email: string, password: string): boolean {
    if (this.users.find(u => u.email === email)) return false;
    this.users.push({ name, email, password });
    return true;
  }

  login(email: string, password: string): any {
    return this.users.find(u => u.email === email && u.password === password) || null;
  }
}
