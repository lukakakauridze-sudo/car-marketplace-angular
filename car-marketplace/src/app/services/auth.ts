import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class Auth {
  private readonly AUTH_KEY = 'car_marketplace_auth';
  private isLoggedInSubject = new BehaviorSubject<boolean>(
    localStorage.getItem(this.AUTH_KEY) === 'true'
  );

  isLoggedIn$ = this.isLoggedInSubject.asObservable();

  get isLoggedIn(): boolean {
    return this.isLoggedInSubject.value;
  }

  login(username: string, password: string): boolean {
    if (username.trim() && password.trim()) {
      localStorage.setItem(this.AUTH_KEY, 'true');
      localStorage.setItem('car_marketplace_user', username.trim());
      this.isLoggedInSubject.next(true);
      return true;
    }
    return false;
  }

  logout(): void {
    localStorage.removeItem(this.AUTH_KEY);
    localStorage.removeItem('car_marketplace_user');
    this.isLoggedInSubject.next(false);
  }

  getCurrentUser(): string {
    return localStorage.getItem('car_marketplace_user') || 'სტუმარი';
  }
}