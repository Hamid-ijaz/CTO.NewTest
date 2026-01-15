import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { RoleService } from '../../services/role.service';
import { Role } from '../../../shared/models/role.model';

@Component({
  selector: 'app-role-list',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './role-list.component.html'
})
export class RoleListComponent implements OnInit {
  roles: Role[] = [];
  loading = false;

  constructor(private roleService: RoleService) {}

  ngOnInit() {
    this.loadRoles();
  }

  loadRoles() {
    this.loading = true;
    this.roleService.getAll().subscribe({
      next: (roles) => {
        this.roles = roles;
        this.loading = false;
      },
      error: () => this.loading = false
    });
  }

  deleteRole(id: string) {
    if (confirm('Are you sure? This might affect users assigned to this role.')) {
      this.roleService.delete(id).subscribe(() => this.loadRoles());
    }
  }
}
