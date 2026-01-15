import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { RoleService } from '../../services/role.service';

@Component({
  selector: 'app-role-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './role-form.component.html'
})
export class RoleFormComponent implements OnInit {
  roleForm: FormGroup;
  isEdit = false;
  roleId: string | null = null;
  loading = false;

  constructor(
    private fb: FormBuilder,
    private roleService: RoleService,
    private router: Router,
    private route: ActivatedRoute
  ) {
    this.roleForm = this.fb.group({
      name: ['', Validators.required],
      description: ['']
    });
  }

  ngOnInit() {
    this.roleId = this.route.snapshot.paramMap.get('id');
    if (this.roleId) {
      this.isEdit = true;
      this.roleService.getById(this.roleId).subscribe(role => {
        this.roleForm.patchValue(role);
      });
    }
  }

  onSubmit() {
    if (this.roleForm.valid) {
      this.loading = true;
      const request = this.isEdit 
        ? this.roleService.update(this.roleId!, this.roleForm.value)
        : this.roleService.create(this.roleForm.value);

      request.subscribe({
        next: () => this.router.navigate(['/roles']),
        error: () => this.loading = false
      });
    }
  }
}
