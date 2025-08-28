import { Routes } from '@angular/router';
import { CounterPageComponent } from './pages/counter/counter-page.component';
import { HeroPageComponent } from './pages/hero/hero-page.component';

export const routes: Routes = [
  {
    path: '',// hace referencia a localhost:4200
    component: CounterPageComponent,
  },
  {
    path: 'hero',// hace referencia a localhost:4200/hero
    component: HeroPageComponent,
  }
];
