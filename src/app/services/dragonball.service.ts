import { Injectable, signal, effect } from "@angular/core";
import { Character } from "../interfaces/character.interface";

const loadFromLocalStorage = () => {
  const characters = localStorage.getItem('characters');

  return characters ? JSON.parse(characters) : [];
}

@Injectable({providedIn: 'root'})
export class DragonballService {
  name = signal('');
  power = signal(0);

  characters = signal<Character[]>(loadFromLocalStorage());

  saveToLocalStorage = effect(() => {// Este callback se ejecuta cuando el valor de la señal characters cambia
    localStorage.setItem('characters', JSON.stringify(this.characters()));
  });

  addCharacter(character: Character) {
    this.characters.update((currentCharacters) => [...currentCharacters, character]);
  }

}
