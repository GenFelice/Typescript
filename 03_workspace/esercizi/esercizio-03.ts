/*
Esercizio 03
------------

Utilizzando il linguaggio TypeScript, si chiede di:

- creare un file `esercizio-03.ts`
- all'interno del file definire una funzione con nome `convertiInLettereNumeroXXX` che
  accetta come parametro un numero compreso tra 0 e 999 e ne restituisce la stringa che
  rappresenta il numero in lettere nella lingua italiana.

Riutilizzare possibilmente le funzioni definite negli esercizi precedenti.

Esempi:

- passando il numero 0 deve restituire la stringa 'zero'
- passando il numero 1 deve restituire la stringa 'uno'
...
- passando il numero 999 deve restituire la stringa 'novecentonovantanove'
*/

import { convertiInLettereNumeroXX } from "./esercizio-02";

// 100 => cento
// 1XX => cento XX
// 200 => due cento
// ..
// 300 = tre cento
// ...
// 900 => nove cento
// 999 => nove cento novantanove

export function convertiInLettereNumeroXXX(n: number): string {
  let result: string = "";

  const centinaia: string[] = [
    "",
    "cento",
    "duecento",
    "trecento",
    "quattrocento",
    "cinquecento",
    "seicento",
    "settecento",
    "ottocento",
    "novecento",
  ];

  if (Number.isInteger(n) && n >= 0 && n <= 999) {
    // Per ottenere le decine, dividiamo per 10 e arrotondiamo per difetto
    let centinaiaNumero = Math.floor(n / 100);

    // Per ottenere le unità, usiamo il resto della divisione per 10
    let unitaDecineNumero = n % 100;

    // conversione delle cifre in lettere
    let centinaiaLettere = "";
    let unitaDecineLettere = "";

    if (centinaiaNumero === 0) {
      centinaiaLettere = "";
      unitaDecineLettere = convertiInLettereNumeroXX(unitaDecineNumero);
    } else if (unitaDecineNumero === 0) {
      centinaiaLettere = centinaia[centinaiaNumero] || "";
      unitaDecineLettere = "";
    } else {
      centinaiaLettere = centinaia[centinaiaNumero] || "";
      unitaDecineLettere = convertiInLettereNumeroXX(unitaDecineNumero);
    }

    result = centinaiaLettere + unitaDecineLettere;
  }

  return result;
}

function generaRandomInt(max: number): number {
  return Math.floor(Math.random() * max);
}

for (let i = 0; i < 50; i++) {
  const n: number = generaRandomInt(1000);
  console.log(n + " => " + convertiInLettereNumeroXXX(n));
}
