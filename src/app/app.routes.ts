import { Routes } from '@angular/router';

export const routes: Routes = [
    {
        path: '',
        loadComponent: () =>
            import('./pages/home/home.component').then(m => m.HomeComponent),
        title: 'Inicio - Marco Hau'
    },
    {
        path: 'about',
        loadComponent: () =>
            import('./pages/about/about.component').then(m => m.AboutComponent),
        title: 'Acerca de mi - Marco Hau'
    },
    {
        path: 'projects',
        loadComponent: () =>
            import('./pages/projects/projects.component').then(m => m.ProjectsComponent),
        title: 'Proyectos - Marco Hau'
    },
    {
        path: 'contact',
        loadComponent: () =>
            import('./pages/contact/contact.component').then(m => m.ContactComponent),
        title: 'Contacto - Marco Hau'
    },
    {
        path: '**',
        redirectTo: ''
    }
];
