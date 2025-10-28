
import { Routes } from '@angular/router';
import { Medico } from './medico/medico';
import { Especialidades } from './especialidades/especialidades';
import { Register } from './medico/register/register';
import { Actualizar } from './medico/actualizar/actualizar';
import { Registerespe } from './especialidades/registerespe/registerespe';
import { Actualizarespe } from './especialidades/actualizarespe/actualizarespe';

export const routes: Routes = [
  {
    path: 'medico',
    component: Medico
  },
  {
    path: 'medico/register',
    component: Register
  },
  {
    path: 'medico/actualizar',
    component: Actualizar
  },
  {
    path: 'medico/actualizar/:id',
    component: Actualizar
  },
  {
    path: 'especialidades',
    component: Especialidades
  },
  {
    path: 'especialidades/registerEspe',
    component: Registerespe
  },
  {
    path: 'especialidades/actualizarEspe',
    component: Actualizarespe
  },
  {
  path: 'especialidades/actualizarEspe/:id',
  component: Actualizarespe
  }

];
