import { Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { AboutComponent } from './about/about.component';
import { PatientComponent } from './patient/patient.component';
import { VisitComponent } from './visit/visit.component';

export const routes: Routes = [
    {path: '', component: HomeComponent},
    {path: 'about', component: AboutComponent},
    {path: 'patient', component: PatientComponent},
    {path : 'visit', component: VisitComponent},
];
