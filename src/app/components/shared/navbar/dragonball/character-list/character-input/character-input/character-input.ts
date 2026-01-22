
import { Component, input, Signal,signal } from '@angular/core';
import { Character } from '../../../../../../../interfaces/character-interface';


@Component({
  selector: 'dragonball-character-input',
  templateUrl: './character-input.html',
})


export class CharacterInput {

  name = signal('');
  power = signal(0);


  addCharacter() {

    if (!this.name() || !this.power() || this.power() <= 0) {
      return
    }

        const newCharacter: Character = {
          // id: this.characters().length + 1,
          id: 1000,
          name: this.name(),
          power: this.power(),
        }

        // this.characters().push(newCharacter);

        // this.characters.update((list) => [...list,newCharacter]);
        console.log({ newCharacter});


        this.resetFields();
  }

  resetFields() {
    this.name.set('');
    this.power.set(0);
  }

}






