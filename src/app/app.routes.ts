import { Routes } from '@angular/router';
import { Home } from './pages/home/home';

export const routes: Routes = [
    { path: '', component: Home },

    { path: 'coupling', loadComponent: () => import('./pages/coupling/coupling').then(m => m.Coupling) },
    { path: 'chains-sprockets', loadComponent: () => import('./pages/sprocket-chain/sprocket-chain').then(m => m.SprocketChain) },
    { path: 'pulley', loadComponent: () => import('./pages/pulleys/pulleys').then(m => m.Pulleys) },
    {
    path: 'v-belts',
    children: [
      {
        path: '',
        loadComponent: () =>
          import('./pages/v-belts/v-belts').then(m => m.VBelts)
      },
      {
        path: 'technical-information',
        loadComponent: () =>
          import('./pages/technical-information/technical-information')
            .then(m => m.TechnicalInformation)
      }
    ]
  },
    { path: 'timing-belts', loadComponent: () => import('./pages/timing-belts/timing-belts').then(m => m.TimingBelts) },
];