export class Person {
  constructor({ firstName, lastName, age, isActive, hobbies = [], meta = {} }) {
    this.firstName = firstName
    this.lastName = lastName
    this.age = age
    this.isActive = isActive
    this.hobbies = hobbies
    this.meta = meta
  }

  getFullName() {
    return `${this.firstName} ${this.lastName}`
  }

  getInfo() {
    return `${this.getFullName()} är ${this.age} år, roll: ${this.meta.role}, aktiv: ${this.isActive}`
  }

  toggleActive() {
    this.isActive = !this.isActive
    return this.isActive
  }
}
