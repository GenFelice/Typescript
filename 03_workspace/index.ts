import { jsPDF } from "jspdf";

// Default export is a4 paper, portrait, using millimeters for units
const doc = new jsPDF();

doc.text("Hello world!", 10, 10);
doc.save("a4.pdf");



class Person {
    private type?: string = "Disoccupato";
    protected age: number = 0;

    private init() {
        this.age = 20;
    }

    constructor(
        public name: string,
        public username: string) {

        this.init();
    }




    saluta() {
        console.log(`Ciao, sono ${this.name}, ho ${this.age} anni e faccio il ${this.type}`);
    }
}

let p: Person = new Person("Daniele", "daniele.arduini");

// console.log(`1: name=${p.name}, type=${p.type}, age=${p.age}`);
console.log(`1: name=${p.name}`);
p.name = "nome2";
console.log("2: name=" + p.name);

p.saluta();
