import { Routes } from '@angular/router';
import { CounterPageComponent } from './pages/counter/counter-page.component';
import { HeroPageComponent } from './pages/hero/hero-page.component';
import { DragonBallPageComponent } from './pages/dragonball/dragonball-page.component';
import { DragonBallSuperPageComponent } from './pages/dragonball-super/dragonball-super-page.component';

export const routes: Routes = [
  {
    path: '',// hace referencia a localhost:4200
    component: CounterPageComponent,
  },
  {
    path: 'hero',// hace referencia a localhost:4200/hero
    component: HeroPageComponent,
  },
  {
    path: 'dragonball',
    component: DragonBallPageComponent,
  },
  {
    path: 'dragonball-super',
    component: DragonBallSuperPageComponent,
  },
  {
    path: '**',// para cualquier ruta que no sean las anteriores ('' o 'hero'), redireccionar a la ruta '' (asi mostraria el componente CounterPageComponent)
    redirectTo: '',
  }
];
