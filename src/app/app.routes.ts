import { Routes } from '@angular/router';
import { MapPage } from './features/map/map-page/map-page';
import { AboutPage } from './features/about/about-page/about-page';

export const routes: Routes = [
  {
    path: '',
    component: MapPage,
  },
  {
    path: 'a-propos',
    component: AboutPage,
  },
  {
    path: '**',
    redirectTo: '',
  },
];
