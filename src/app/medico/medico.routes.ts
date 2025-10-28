import { Routes } from '@angular/router';
import { Register } from "./register/register";
import { Actualizar } from './actualizar/actualizar';


export const medicoRoutes: Routes = [
  {
    path: 'register',
    component: Register
  },
  {
    path: 'actualizar',
    component: Actualizar
  }
]
