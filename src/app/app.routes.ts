import { Routes } from '@angular/router';
import { Main } from './components/main/main';
import { Time } from './components/time/time';
import { Tarjet } from './components/tarjet/tarjet';

export const routes: Routes = [
  { path: 'main', component: Main },
  { path: 'time', component: Time },
  { path: 'tarjet', component: Tarjet },
  { path: '', redirectTo: '/main', pathMatch: 'full' },
  { path: '**', redirectTo: '/main' }
];

