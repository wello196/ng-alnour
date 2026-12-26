import { RenderMode, ServerRoute } from '@angular/ssr';

export const serverRoutes: ServerRoute[] = [
  {
    path: 'coupling/:slug',
    renderMode: RenderMode.Prerender,
    getPrerenderParams: async () => [
      { slug: 'orpex' },
      { slug: 'hrc' },
      { slug: 'flex' },
      { slug: 'taper-bushes' },
      { slug: 'clamping-sets' }
    ]
  },
  {
    path: 'chains-sprockets/:slug',
    renderMode: RenderMode.Prerender,
    getPrerenderParams: async () => [
      { slug: 'roller-chains-premium' },
      { slug: 'roller-chains-standard' },
      { slug: 'sprockets-pre-drilled-machined' },
      { slug: 'sprocket-discs-pre-drilled-machined' },
      { slug: 'sprockets-for-taper-bushings' }
    ]
  },
  {
    path: 'pulley/:slug',
    renderMode: RenderMode.Prerender,
    getPrerenderParams: async () => [
      { slug: 'v-belt-pulleys' },
      { slug: 'wso-v-belt-pulleys' },
      { slug: 'timing-belt-pulleys' }
    ]
  },
  {
    path: 'v-belts/:slug',
    renderMode: RenderMode.Prerender,
    getPrerenderParams: async () => [
      { slug: 'strongbelt-classic' },
      { slug: 'strongbelt-cursus' },
      { slug: 'strongbelt-maximum-pluris' },
      { slug: 'strongbelt-varius' },
      { slug: 'strongbelt-classic-open-flanked' },
      { slug: 'strongbelt-robustus' },
      { slug: 'strongbelt-forma' }
    ]
  },
  {
    path: 'timing-belts/:slug',
    renderMode: RenderMode.Prerender,
    getPrerenderParams: async () => [
      { slug: 'strongbelt-impuls' },
      { slug: 'strongbelt-fortis' },
      { slug: 'strongbelt-motus' },
      { slug: 'strongbelt-premium' },
      { slug: 'strongbelt-std' },
      { slug: 'strongbelt-inch' },
      { slug: 'open-ended-timing-belt' }
    ]
  },
  {
    path: '**',
    renderMode: RenderMode.Prerender
  }
];