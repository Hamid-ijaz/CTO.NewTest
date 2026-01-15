import { Injectable } from '@angular/core';
import { ApiService } from '../../core/services/api.service';
import { Role } from '../../shared/models/role.model';

@Injectable({
  providedIn: 'root'
})
export class RoleService {
  constructor(private apiService: ApiService) {}

  getAll() {
    return this.apiService.get<Role[]>('/roles');
  }

  getById(id: string) {
    return this.apiService.get<Role>(`/roles/${id}`);
  }

  create(role: Partial<Role>) {
    return this.apiService.post<Role>('/roles', role);
  }

  update(id: string, role: Partial<Role>) {
    return this.apiService.put<Role>(`/roles/${id}`, role);
  }

  delete(id: string) {
    return this.apiService.delete(`/roles/${id}`);
  }
}
