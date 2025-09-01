import { Component, OnInit, output, signal } from '@angular/core';
import { Character } from '../../interfaces/character.interface';

@Component({
  selector: 'dragonball-character-add',
  templateUrl: './character-add.component.html',
})

export class CharacterAddComponent {
  name = signal('');
  power = signal(0);// usar señal para manejar estado

  newCharacter = output<Character>();// usar output para emitir eveneto newCharacter

  addCharacter() {
    // console.log({ name: this.name(), power: this.power() });

    if (!this.name() || !this.power() || this.power() < 0) {
      return;// salir de la funcion
    }

    const newCharacter: Character = {
      // id: this.characters().length + 1,
      id: Math.floor(Math.random() * 1000),
      name: this.name(),
      power: this.power(),
    }

    // console.log(newCharacter);
    this.newCharacter.emit(newCharacter);// emision del evento newCharacter por parte del componente CharacterAddComponent (dragonball-character-add) enviando un objeto de tipo Character... para que despues, se ejecute la funcion addCharacter del componente DragonBallSuperPageComponent (dragonball-super)
    this.resetFields();
  }

  resetFields() {
    this.name.set('');
    this.power.set(0);
  }
}
