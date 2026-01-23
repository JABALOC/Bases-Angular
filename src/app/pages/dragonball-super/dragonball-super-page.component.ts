import { Component, inject, signal } from '@angular/core'
import { CharacterList } from "../../components/shared/navbar/dragonball/character-list/character-list";
import { CharacterInput } from "../../components/shared/navbar/dragonball/character-list/character-input/character-input/character-input";
import { DragonBallService } from '../../services/dragonball.service';


@Component ({
  templateUrl: './dragonball-super-page.component.html',
  selector: 'dragonball-super',
  imports: [CharacterList, CharacterInput],
})


export class DragonballSuperPageComponent {
  

  public dragonballService = inject(DragonBallService);

}
