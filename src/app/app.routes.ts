import { Login } from './login/login';
import { Dashboard } from './dashboard/dashboard';
import { Courses } from './courses/courses';
import { Profile } from './profile/profile';
import { authGuard } from './auth.guard';

export const routes = [
  { path: '', component: Login },
  { path: 'dashboard', component: Dashboard, canActivate: [authGuard] },
  { path: 'courses', component: Courses, canActivate: [authGuard] },
  { path: 'profile', component: Profile, canActivate: [authGuard] }
];
