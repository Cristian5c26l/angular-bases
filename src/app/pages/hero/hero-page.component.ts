import { Component, computed, signal } from '@angular/core';
import { UpperCasePipe } from '@angular/common';

@Component({
  templateUrl: './hero-page.component.html',
  imports: [UpperCasePipe],// para poder usar el pipe uppercase en hero-page.component.html. Ese pipe transforma el valor de una señal de manera visual SIN MUTAR dicho valor (solo lo hace de forma visual)
})
export class HeroPageComponent {
  name = signal('Ironman');
  age = signal(45);// señal age

  heroDescription = computed(() => {// heroDescription es una señal computada (de solo lectura) que solo se puede cambiar su valor o actualizarse cuando cambia el valor de la señal name o age o ambas
    const description = `${this.name()} - ${this.age()}`;
    return description;
  });

  capitalizedName = computed(() => this.name().toUpperCase());

  changeHero() {
    this.name.set('Spiderman');
    this.age.set(22);
  }

  changeAge() {// cambio de valor de la señal name
    this.age.set(60);
  }

  resetForm() {
    this.name.set('Ironman');
    this.age.set(45);
  }
}
