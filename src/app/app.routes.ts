import { Routes } from '@angular/router';
import { Inicio } from './paginas/inicio/inicio';

export const routes: Routes = [
  { path: '', component: Inicio, title: 'Búzios · Os Mais Amados do Rio' },
  { path: '**', redirectTo: '' },
];
