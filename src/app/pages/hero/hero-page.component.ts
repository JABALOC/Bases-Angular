import { Component, computed, signal } from "@angular/core";


@Component({
  templateUrl: './hero-page.component.html'
})

export class HeroPageComponent {

  name = signal('Ironman');
  age = signal(45);

  getHeroDescription() {
    return `${this.name()} - ${this.age()} `
  }

  heroDescription = computed(() => {
    const description = `
      ${this.name()} - ${this.age()}
    `
    return description;
  })

  capitalizedName = computed(() => {
    const capitalized = this.name().toUpperCase();
    return capitalized;
  })

  changeHero() {
    this.name.set('Spiderman');
  }
  changeAge() {
    this.age.set(22);
  }

  resetForm() {
    this.name.set('Ironman');
    this.age.set(45);
  }

}
