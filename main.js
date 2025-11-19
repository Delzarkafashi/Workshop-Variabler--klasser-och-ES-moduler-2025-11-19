import { Person } from "./Person.js"

const output = document.getElementById("output")

const person1 = new Person({
  firstName: "yolo",
  lastName: "yoloson",
  age: 20,
  isActive: true,
  hobbies: ["fotboll", "programering"],
  meta: { role: "student", country: "Sweden" }
})

const person2 = new Person({
  firstName: "delzar",
  lastName: "kafashi",
  age: 30,
  isActive: false,
  hobbies: ["BJJ", "programering"],
  meta: { role: "student", country: "Sweden" }
})

console.log(person1.getFullName())
console.log(person1.getInfo())

function renderPersons(persons) {
  if (!output) return

  output.textContent = persons
    .map(person => person.getInfo())
    .join("\n")
}

renderPersons([person1, person2])
