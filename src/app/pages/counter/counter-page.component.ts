import { ChangeDetectionStrategy, Component, signal } from "@angular/core";


@Component({
  templateUrl: './counter-page.component.html',
  styles:`
  button {
    padding: 5px;
    margin: 5px;
    width: 100px;

  }
  `,

})
export class CounterPageComponent {
  counter:number = 0;
  counterSignal = signal(0);


  increaseBy(value: number) {
    this.counter += value;
    this.counterSignal.update((valor) => valor + value);
  }

  decreaseBy(value: number) {
    this.counter -= value;
    this.counterSignal.update((current) => current - value);
  }

  resetCounter() {
    this.counter = 0;
    this.counterSignal.set(0);
  }

}
