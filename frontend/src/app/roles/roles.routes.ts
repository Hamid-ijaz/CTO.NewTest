import { Routes } from '@angular/router';
import { RoleListComponent } from './components/role-list/role-list.component';
import { RoleFormComponent } from './components/role-form/role-form.component';
import { adminGuard } from '../auth/guards/auth.guard';

export const ROLES_ROUTES: Routes = [
  { path: '', component: RoleListComponent, canActivate: [adminGuard] },
  { path: 'create', component: RoleFormComponent, canActivate: [adminGuard] },
  { path: 'edit/:id', component: RoleFormComponent, canActivate: [adminGuard] }
];
