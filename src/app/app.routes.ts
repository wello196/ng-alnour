
import { Routes } from '@angular/router';
import { Home } from './pages/home/home';

export const routes: Routes = [
  { path: '', component: Home },

  {
    path: 'coupling',
    children: [
      {
        path: '',
        loadComponent: () =>
          import('./pages/coupling/coupling').then(m => m.Coupling)
      },
      {
        path: ':slug',
        data: { category: 'couplings' },
        loadComponent: () =>
          import('./pages/product-details/product-details')
            .then(m => m.ProductDetails)
      }
    ]
  },

  {
    path: 'chains-sprockets',
    children: [
      {
        path: '',
        loadComponent: () =>
          import('./pages/sprocket-chain/sprocket-chain')
            .then(m => m.SprocketChain)
      },
      {
        path: ':slug',
        data: { category: 'chains-sprockets' },
        loadComponent: () =>
          import('./pages/product-details/product-details')
            .then(m => m.ProductDetails)
      }
    ]
  },

  {
    path: 'pulley',
    children: [
      {
        path: '',
        loadComponent: () =>
          import('./pages/pulleys/pulleys').then(m => m.Pulleys)
      },
      {
        path: ':slug',
        data: { category: 'pulleys' },
        loadComponent: () =>
          import('./pages/product-details/product-details')
            .then(m => m.ProductDetails)
      }
    ]
  },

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
      },
      {
        path: ':slug',
        data: { category: 'v-belts' },
        loadComponent: () =>
          import('./pages/product-details/product-details')
            .then(m => m.ProductDetails)
      }
    ]
  },

  {
    path: 'timing-belts',
    children: [
      {
        path: '',
        loadComponent: () =>
          import('./pages/timing-belts/timing-belts')
            .then(m => m.TimingBelts)
      },
      {
        path: ':slug',
        data: { category: 'timing-belts' },
        loadComponent: () =>
          import('./pages/product-details/product-details')
            .then(m => m.ProductDetails)
      }
    ]
  }
];
