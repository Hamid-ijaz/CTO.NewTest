import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { UserService } from '../../services/user.service';
import { RoleService } from '../../../roles/services/role.service';
import { Role } from '../../../shared/models/role.model';

@Component({
  selector: 'app-user-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './user-form.component.html'
})
export class UserFormComponent implements OnInit {
  userForm: FormGroup;
  roles: Role[] = [];
  isEdit = false;
  userId: string | null = null;
  loading = false;
  error: string | null = null;

  constructor(
    private fb: FormBuilder,
    private userService: UserService,
    private roleService: RoleService,
    private router: Router,
    private route: ActivatedRoute
  ) {
    this.userForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      username: ['', Validators.required],
      password: ['', this.isEdit ? [] : [Validators.required, Validators.minLength(6)]],
      firstName: ['', Validators.required],
      lastName: ['', Validators.required],
      roleId: ['', Validators.required],
      isActive: [true]
    });
  }

  ngOnInit() {
    this.loadRoles();
    this.userId = this.route.snapshot.paramMap.get('id');
    if (this.userId) {
      this.isEdit = true;
      this.loadUser();
      this.userForm.get('password')?.clearValidators();
      this.userForm.get('password')?.updateValueAndValidity();
    }
  }

  loadRoles() {
    this.roleService.getAll().subscribe(roles => this.roles = roles);
  }

  loadUser() {
    if (this.userId) {
      this.loading = true;
      this.userService.getById(this.userId).subscribe({
        next: (user) => {
          this.userForm.patchValue({
            email: user.email,
            username: user.username,
            firstName: user.firstName,
            lastName: user.lastName,
            roleId: user.role?.id,
            isActive: user.isActive
          });
          this.loading = false;
        },
        error: () => this.loading = false
      });
    }
  }

  onSubmit() {
    if (this.userForm.valid) {
      this.loading = true;
      const userData = { ...this.userForm.value };
      if (this.isEdit && !userData.password) {
        delete userData.password;
      }

      const request = this.isEdit 
        ? this.userService.update(this.userId!, userData)
        : this.userService.create(userData);

      request.subscribe({
        next: () => {
          this.router.navigate(['/users']);
        },
        error: (err) => {
          this.error = err.error?.message || 'Operation failed';
          this.loading = false;
        }
      });
    }
  }
}
