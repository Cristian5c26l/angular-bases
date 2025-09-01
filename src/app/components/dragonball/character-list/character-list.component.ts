import { Component, Input, input } from '@angular/core';
import { Character } from '../../../interfaces/character.interface';

@Component({
  selector: 'dragonball-character-list',
  templateUrl: './character-list.component.html',
})

export class CharacterListComponent {
  // @Input() listName: string = 'Listado de personajes';
  characters = input.required<Character[]>();// este componente hijo, recibe de su padre (que es DragonBallSuperPageComponent), una propiedad de entrada llamada characters que almacena una señal por la cual fluye un array de objetos tipo Character
  listName = input.required<string>();
}
