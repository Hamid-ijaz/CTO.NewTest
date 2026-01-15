import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { UserService } from '../../services/user.service';
import { User } from '../../../shared/models/user.model';

@Component({
  selector: 'app-user-detail',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div *ngIf="user" class="max-w-2xl mx-auto bg-white shadow-md rounded-lg overflow-hidden p-6">
      <h2 class="text-2xl font-bold mb-4">{{ user.firstName }} {{ user.lastName }}</h2>
      <div class="space-y-2">
        <p><strong>Username:</strong> {{ user.username }}</p>
        <p><strong>Email:</strong> {{ user.email }}</p>
        <p><strong>Role:</strong> {{ user.role?.name }}</p>
        <p><strong>Status:</strong> {{ user.isActive ? 'Active' : 'Inactive' }}</p>
        <p><strong>Created At:</strong> {{ user.createdAt | date:'medium' }}</p>
      </div>
      <div class="mt-6">
        <a routerLink="/users" class="text-indigo-600 hover:underline">&larr; Back to List</a>
      </div>
    </div>
  `
})
export class UserDetailComponent implements OnInit {
  user: User | null = null;

  constructor(private userService: UserService, private route: ActivatedRoute) {}

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.userService.getById(id).subscribe(user => this.user = user);
    }
  }
}
