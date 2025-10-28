import { Routes } from '@angular/router';
import { Registerespe } from './registerespe/registerespe';
import { Actualizarespe } from './actualizarespe/actualizarespe';

export const especialidadesRoutes: Routes = [
  {
    path: 'registerEspe',
    component: Registerespe
  },
  {
    path: 'actualizarEspe',
    component: Actualizarespe
  }
];
