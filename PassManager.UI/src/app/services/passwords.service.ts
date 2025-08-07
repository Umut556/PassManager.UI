import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Password } from '../models/password';
import { AuthService } from './auth.service';

@Injectable({
  providedIn: 'root'
})
export class PasswordsService {
  baseUrl = '/api/Passwords/';

  constructor(private http: HttpClient, private authService: AuthService) { }

  getPasswordsByGroup(groupId: number): Observable<Password[]> {
    const headers = this.getAuthHeaders();
    return this.http.get<Password[]>(this.baseUrl + 'group/' + groupId, { headers });
  }

  addPassword(password: Password): Observable<Password> {
    const headers = this.getAuthHeaders();
    return this.http.post<Password>(this.baseUrl, password, { headers });
  }

  updatePassword(password: Password): Observable<any> {
    const headers = this.getAuthHeaders();
    return this.http.put(this.baseUrl + password.id, password, { headers });
  }

  deletePassword(passwordId: number): Observable<any> {
    const headers = this.getAuthHeaders();
    return this.http.delete(this.baseUrl + passwordId, { headers });
  }

  private getAuthHeaders(): HttpHeaders {
    const token = this.authService.getToken();
    return new HttpHeaders({
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    });
  }
}