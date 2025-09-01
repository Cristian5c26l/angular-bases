import { ApplicationConfig, provideZoneChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';
import { HashLocationStrategy, LocationStrategy } from '@angular/common';

export const appConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(routes),

    // HashStrategy (para arreglar el problema de que la aplicacion de angular en su version de produccion, al estar en /dragonball-super por ejemplo y actualizar el navegador web, no diga "page not found")
    {
      provide: LocationStrategy,
      useClass: HashLocationStrategy,
    },
  ]
};
