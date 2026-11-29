class Character {
  #health;

  constructor(name, health, attackPower) {
    this.name = name;
    this.#health = health;
    this.attackPower = attackPower;
  }

  getHealth() {
    return this.#health;
  }

  isAlive() {
    return this.#health > 0;
  }

  takeDamage(damage) {
    this.#health = Math.max(0, this.#health - damage);
  }

  attack(target) {
    target.takeDamage(this.attackPower);
    console.log(`${this.name} атакує ${target.name}`);
  }

  showStatus() {
    console.log(`${this.name}: ${this.getHealth()} HP`);
  }
}

class Player extends Character {
  constructor(name, health = 100, attackPower = 20) {
    super(name, health, attackPower);
    this.inventory = ["Меч", "Щит", "Зілля здоров'я"];
  }
}

class Monster extends Character {
  constructor(name, health = 80, attackPower = 15) {
    super(name, health, attackPower);
  }
}

const hero = new Player("Герой");
const thor = new Monster("Гоблін");

while (hero.isAlive() && thor.isAlive()) {
  hero.attack(thor);
  thor.showStatus();

  if (thor.isAlive()) {
    thor.attack(hero);
    hero.showStatus();
  }
}

if (hero.isAlive()) {
  console.log("Переміг гравець!");
} else {
  console.log("Переміг монстр!");
}