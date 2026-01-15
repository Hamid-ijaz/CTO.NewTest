import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../../auth/services/auth.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule],
  template: `
    <nav class="bg-white shadow-sm h-16 flex items-center justify-between px-6">
      <div class="text-xl font-bold text-indigo-600">CTO NewTest</div>
      <div class="flex items-center gap-4">
        <span class="text-gray-600">{{ authService.currentUser()?.firstName }} {{ authService.currentUser()?.lastName }} ({{ authService.currentUser()?.role?.name }})</span>
        <button (click)="authService.logout()" class="text-sm text-red-600 hover:text-red-800 font-medium">Logout</button>
      </div>
    </nav>
  `
})
export class NavbarComponent {
  constructor(public authService: AuthService) {}
}
