/*
- tipo-04.ts
  
  Definisci un tipo di dato per rappresentare il nome di un contatto ed il relativo numero di telefono.
  Il numero di telefono deve essere una stringa con il formato "xxx-xxx-xxxx", dove "x" rappresenta un cifra numerica.
  Crea una funzione che accetta come parametro un oggetto del tipo di dato definito e restituisce true se il formato è corretto
  e false altrimenti.
*/

// Definisci un tipo di dato per rappresentare il nome di un contatto ed il relativo numero di telefono.
interface Contatto {
  nome: string;
  telefono: string;
}

function verificaContatto(c: Contatto): boolean {
  let result: boolean = false;

  if (c && c.nome && c.telefono && c.telefono.length === 12) {
    const caratteri = c.telefono.split("");

    for (let i = 0; i < caratteri.length; i++) {
      // estraggo dalla stringa del telefono un carattere per volta
      const ch = caratteri[i];

      // controllo il tipo di carattere se è ok nella posizione corrente
      // finché il controllo è ok continuo, altrimenti interrompo

      // 012345678901
      // xxx-xxx-xxxx

      if (ch === "-" && (i === 3 || i === 7)) {
        // tutto ok
        result = true;
      } else if (
        (ch === "0" ||
          ch === "1" ||
          ch === "2" ||
          ch === "3" ||
          ch === "4" ||
          ch === "5" ||
          ch === "6" ||
          ch === "7" ||
          ch === "8" ||
          ch === "9") &&
        i !== 3 &&
        i !== 7
      ) {
        // tutto ok
        result = true;
      } else {
        // errore!
        result = false;
        break;
      }
    }
  }

  return result;
}

let c1: Contatto = { nome: "Daniele", telefono: "12312542362" };
let c2: Contatto = { nome: "Mario", telefono: "123-456-7890" };
let c3: Contatto = { nome: "Luigi", telefono: "123-456-789" };

console.log(`${c1.nome}: ${c1.telefono}: ${verificaContatto(c1)}`);
console.log(`${c2.nome}: ${c2.telefono}: ${verificaContatto(c2)}`);
console.log(`${c3.nome}: ${c3.telefono}: ${verificaContatto(c3)}`);
