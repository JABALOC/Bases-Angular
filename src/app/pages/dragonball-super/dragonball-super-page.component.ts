import { Component, signal } from '@angular/core'
import { CharacterList } from "../../components/shared/navbar/dragonball/character-list/character-list";
import { CharacterInput } from "../../components/shared/navbar/dragonball/character-list/character-input/character-input/character-input";

export interface Character {
  id: number;
  name: string;
  power: number;
}


@Component ({
  templateUrl: './dragonball-super-page.component.html',
  selector: 'dragonball-super',
  imports: [CharacterList, CharacterInput],
})

export class DragonballSuperPageComponent {


  characters = signal<Character[]>([
    {id: 1, name: 'Goku', power: 9001},
    {id: 2, name: 'Vegeta', power: 8700},

  ]);


}
