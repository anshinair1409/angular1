import { Routes } from '@angular/router';
import { Contact } from './contact/contact';
// import { serverRoutes } from './app.routes.server';
import { Header } from './header/header';
import { Aboutus } from './aboutus/aboutus';

export const routes: Routes = [
    {path: '', redirectTo: "contact", pathMatch: 'full'},
    {path: "contact", component: Contact},
    {path: "header", component: Header},
    {path: "aboutus",component:Aboutus}
];
