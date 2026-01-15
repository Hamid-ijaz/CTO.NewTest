import { Injectable } from '@angular/core';
import { ApiService } from '../../core/services/api.service';
import { User } from '../../shared/models/user.model';

@Injectable({
  providedIn: 'root'
})
export class UserService {
  constructor(private apiService: ApiService) {}

  getAll() {
    return this.apiService.get<User[]>('/users');
  }

  getById(id: string) {
    return this.apiService.get<User>(`/users/${id}`);
  }

  create(user: Partial<User>) {
    return this.apiService.post<User>('/users', user);
  }

  update(id: string, user: Partial<User>) {
    return this.apiService.put<User>(`/users/${id}`, user);
  }

  delete(id: string) {
    return this.apiService.delete(`/users/${id}`);
  }
}
