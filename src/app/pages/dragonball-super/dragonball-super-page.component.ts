import { Component, inject, signal } from '@angular/core';
import { CharacterListComponent } from '../../components/dragonball/character-list/character-list.component';
import { CharacterAddComponent } from '../../components/dragonball/character-add.component';
import { DragonballService } from '../../services/dragonball.service';

interface Character {
  id: number;
  name: string;
  power: number;
}

@Component({
  templateUrl: './dragonball-super-page.component.html',
  selector: 'dragonball-super',// para evitar colision con la otra pagina de dragon ball (que no deberia de pasar)... PERO EN GENERAL, LOS COMPONENTES QUE SON PAGINA NO DEBEN TENER selector
  imports: [CharacterListComponent, CharacterAddComponent],// CharacterListComponent es un componente "hijo", identificado con el selector "dragonball-character-list"
})
export class DragonBallSuperPageComponent {

  public dragonballService = inject(DragonballService);// dependencia de DragonballService (es decir, instancia de DragonballService) inyectada a DragonBallSuperPageComponent. Se importaria DragonballService (desde imports) solo si dicho servicio DragonballService estuviera basado en algun feature o algun scope
  // name = signal('');
  // power = signal(0);

  // characters = signal<Character[]>([
  //   { id: 1, name: 'Goku', power: 9001 },
  //   { id: 2, name: 'Vegeta', power: 8000 },
  // ]);

  // addCharacter(character: Character) {
  //   this.characters.update((currentCharacters) => [...currentCharacters, character]);
  // }
}
