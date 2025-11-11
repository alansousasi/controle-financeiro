import { Routes } from '@angular/router';
import { UserListComponent } from './users/user-list/user-list.component';
import { UserFormComponent } from './users/user-form/user-form.component';
import { PerfilFormComponent } from './perfil/perfil-form/perfil-form.component';
import { PerfilListComponent } from './perfil/perfil-list/perfil-list.component';
import { HomeComponent } from './pages/home/home.component';
import { AboutComponent } from './pages/about/about.component';
import { LayoutComponent } from './shared/layout/layout.component';

export const routes: Routes = [
  {
    path: '',
    component: LayoutComponent,
    children: [
      { path: '', component: HomeComponent },
      { path: 'about', component: AboutComponent },
      { path: 'users', component: UserListComponent },
      { path: 'users/new', component: UserFormComponent },
      { path: 'users/edit/:id', component: UserFormComponent },
      { path: 'perfil', component: PerfilListComponent },
      { path: 'perfil/new', component: PerfilFormComponent },
      { path: 'perfil/edit/:id', component: PerfilFormComponent},
    ],
  },

  { path: '**', redirectTo: 'users' }
];


