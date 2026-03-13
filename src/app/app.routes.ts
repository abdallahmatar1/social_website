import { Routes } from '@angular/router';
import { AuthLayoutComponent } from './layouts/auth-layout/auth-layout.component';
import { MainLayoutComponent } from './layouts/main-layout/main-layout.component';
import { LoginComponent } from './features/login/login.component';
import { RegisterComponent } from './features/register/register.component';
import { ForgetpasswordComponent } from './features/forgetpassword/forgetpassword.component';
import { FeedComponent } from './features/feed/feed.component';
import { ProfileComponent } from './features/profile/profile.component';
import { NotificationComponent } from './features/notification/notification.component';
import { NotfoundComponent } from './features/notfound/notfound.component';
import { authGuard } from './core/auth/guards/auth-guard';
import { ChangepasswordComponent } from './features/changepassword/changepassword.component';
import { guardGuard } from './core/auth/guards/guard-guard';

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  {
    path: '',
    canActivate: [guardGuard],
    component: AuthLayoutComponent,
    children: [
      { path: 'login', component: LoginComponent, title: 'login page' },
      { path: 'register', component: RegisterComponent, title: 'register page' },
      { path: 'forget', component: ForgetpasswordComponent, title: 'forget page' },
    ],
  },
  {
    path: '',
    component: MainLayoutComponent,
    canActivate: [authGuard],
    children: [
      { path: 'feed', component: FeedComponent, title: 'feed page' },
      { path: 'profile', component: ProfileComponent, title: 'profile page' },
      { path: 'notification', component: NotificationComponent, title: 'notification page' },
      { path: 'changePassword', component: ChangepasswordComponent, title: 'change page' },
    ],
  },
  { path: '**', component: NotfoundComponent, title: 'notfound page' },
];
