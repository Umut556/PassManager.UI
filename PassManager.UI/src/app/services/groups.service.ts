import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Group } from '../models/group';
import { AuthService } from './auth.service';

@Injectable({
  providedIn: 'root'
})
export class GroupsService {
  baseUrl = '/api/Groups/';

  constructor(private http: HttpClient, private authService: AuthService) { }

  getGroups(): Observable<Group[]> {
    const headers = this.getAuthHeaders();
    return this.http.get<Group[]>(this.baseUrl, { headers });
  }

  addGroup(groupName: string): Observable<Group> {
    const headers = this.getAuthHeaders();
    const body = { groupName };
    return this.http.post<Group>(this.baseUrl, body, { headers });
  }

  updateGroup(group: Group): Observable<any> {
    const headers = this.getAuthHeaders();
    return this.http.put(this.baseUrl + group.id, group, { headers });
  }

  deleteGroup(groupId: number): Observable<any> {
    const headers = this.getAuthHeaders();
    return this.http.delete(this.baseUrl + groupId, { headers });
  }

  private getAuthHeaders(): HttpHeaders {
    const token = this.authService.getToken();
    return new HttpHeaders({
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    });
  }
}