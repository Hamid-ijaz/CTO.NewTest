import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { AuthService } from '../../../auth/services/auth.service';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="w-64 bg-gray-800 text-white min-h-screen flex flex-col">
      <div class="p-6 text-2xl font-bold border-b border-gray-700">Menu</div>
      <nav class="flex-1 mt-4">
        <a routerLink="/dashboard" routerLinkActive="bg-gray-700" class="block py-2.5 px-6 hover:bg-gray-700 transition duration-200">Dashboard</a>
        <a routerLink="/users" routerLinkActive="bg-gray-700" class="block py-2.5 px-6 hover:bg-gray-700 transition duration-200">Users</a>
        <a *ngIf="authService.isAdmin()" routerLink="/roles" routerLinkActive="bg-gray-700" class="block py-2.5 px-6 hover:bg-gray-700 transition duration-200">Roles</a>
      </nav>
    </div>
  `
})
export class SidebarComponent {
  constructor(public authService: AuthService) {}
}
