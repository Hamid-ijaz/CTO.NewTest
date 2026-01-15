import { Routes } from '@angular/router';
import { UserListComponent } from './components/user-list/user-list.component';
import { UserFormComponent } from './components/user-form/user-form.component';
import { UserDetailComponent } from './components/user-detail/user-detail.component';
import { adminGuard } from '../auth/guards/auth.guard';

export const USERS_ROUTES: Routes = [
  { path: '', component: UserListComponent },
  { path: 'create', component: UserFormComponent, canActivate: [adminGuard] },
  { path: 'edit/:id', component: UserFormComponent },
  { path: ':id', component: UserDetailComponent }
];
