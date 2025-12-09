import { Routes } from '@angular/router';

import { HomeComponent } from './home/home.component';
import { CarCatalogComponent } from './car-catalog/car-catalog.component';
import { CarDetailComponent } from './car-detail/car-detail.component';
import { ContactComponent } from './contact/contact.component';
import { LoginComponent } from './login/login.component';

import { AdminDashboardComponent } from './admin-dashboard/admin-dashboard.component';
import { CarFormComponent } from './car-form/car-form.component';
import { ContactsAdminComponent } from './contacts-admin/contacts-admin.component';

export const routes: Routes = [
    { path: '', component: HomeComponent },
    { path: 'catalog', component: CarCatalogComponent },
    { path: 'cars/:id', component: CarDetailComponent },
    { path: 'contact', component: ContactComponent },
    { path: 'login', component: LoginComponent },
    { path: 'admin', component: AdminDashboardComponent },
    { path: 'admin/add-car', component: CarFormComponent },
    { path: 'admin/contacts', component: ContactsAdminComponent }
];
