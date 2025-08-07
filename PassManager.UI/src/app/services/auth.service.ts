import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, tap, map } from 'rxjs';
import { UserForRegister } from '../models/user-for-register';
import { UserForLogin } from '../models/user-for-login';
import { Token } from '../models/token';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  baseUrl = '/api/auth/';

  constructor(private http: HttpClient, private router: Router) { }

  private getAuthHeaders(): HttpHeaders {
    const token = this.getToken();
    return new HttpHeaders({
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    });
  }

  register(userForRegister: UserForRegister): Observable<any> {
    return this.http.post(this.baseUrl + 'register', userForRegister);
  }

  login(userForLogin: UserForLogin): Observable<Token> {
    return this.http.post<Token>(this.baseUrl + 'login', userForLogin)
      .pipe(
        tap(response => {
          if (response && response.token) {
            this.saveToken(response.token);
          }
        })
      );
  }

  saveToken(token: string): void {
    localStorage.setItem('token', token);
  }

  getToken(): string | null {
    return localStorage.getItem('token');
  }

  isLoggedIn(): boolean {
    return !!localStorage.getItem('token');
  }

  logout(): void {
    localStorage.removeItem('token');
    this.router.navigate(['/login']);
  }

  getCurrentUserEmail(): Observable<string> {
    return this.http.get<{ email: string }>(this.baseUrl + 'me', { headers: this.getAuthHeaders() })
      .pipe(
        map(response => response.email)
      );
  }

  updateEmail(newEmail: string, password: string): Observable<any> {
    const body = { newEmail, password };
    return this.http.put(this.baseUrl + 'update-email', body, { headers: this.getAuthHeaders() });
  }

  changePassword(oldPassword: string, newPassword: string): Observable<any> {
    const body = { oldPassword, newPassword };
    return this.http.put(this.baseUrl + 'change-password', body, { headers: this.getAuthHeaders() });
  }

  deleteAccount(): Observable<any> {
    return this.http.delete(this.baseUrl + 'delete-account', {
      headers: this.getAuthHeaders()
    });
  }
}
