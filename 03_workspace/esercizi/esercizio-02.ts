/*
Esercizio 02
------------

Utilizzando il linguaggio TypeScript, si chiede di:

- creare un file `esercizio-02.ts`
- all'interno del file definire una funzione con nome `convertiInLettereNumeroXX` che
   accetta come parametro un numero compreso tra 0 e 99 e ne restituisce la stringa che
   rappresenta il numero in lettere nella lingua italiana.

Riutilizzare possibilmente le funzioni definite negli esercizi precedenti.

Esempi:

- passando il numero 0 deve restituire la stringa 'zero'
- passando il numero 1 deve restituire la stringa 'uno'
 ...
- passando il numero 99 deve restituire la stringa 'novantanove'
*/

import { convertiInLettereNumeroX } from "./esercizio-01";

// 10 => dieci
// 11 => undici
// 12 => dodici
// ...
// 20 => venti
// 21 => vent uno
// 22 => venti due
// 23 => venti tre
// ...
// 28 => vent otto
// ...
// 30 => trenta
// 31 => trent uno
// ...

export function convertiInLettereNumeroXX(n: number): string {
  let result: string = "";

  const decine: string[] = [
    "",
    "dieci",
    "venti",
    "trenta",
    "quaranta",
    "cinquanta",
    "sessanta",
    "settanta",
    "ottanta",
    "novanta",
  ];

  const teens: string[] = [
    "dieci",
    "undici",
    "dodici",
    "tredici",
    "quattordici",
    "quindici",
    "sedici",
    "diciassette",
    "diciotto",
    "diciannove",
  ];

  if (Number.isInteger(n) && n >= 0 && n <= 99) {
    // Per ottenere le decine, dividiamo per 10 e arrotondiamo per difetto
    let decinaNumero = Math.floor(n / 10);

    // Per ottenere le unità, usiamo il resto della divisione per 10
    let unitaNumero = n % 10;

    // conversione delle cifre in lettere
    let decinaLettere = "";
    let unitaLettere = "";

    // let unitaLettere = ( n > 0 && unitaNumero === 0 ? '' : convertiInLettereNumeroX(unitaNumero) );

    if (n >= 11 && n <= 19) {
      decinaLettere = "";
      unitaLettere = teens[unitaNumero] || "";
    } else if (decinaNumero === 0) {
      decinaLettere = "";
      unitaLettere = convertiInLettereNumeroX(unitaNumero);
    } else if (unitaNumero === 0 && decine[decinaNumero]) {
      decinaLettere = decine[decinaNumero];
      unitaLettere = "";
    } else {
      decinaLettere = decine[decinaNumero] || "";
      unitaLettere = convertiInLettereNumeroX(unitaNumero);

      if (iniziaConVocale(unitaLettere)) {
        decinaLettere = decinaLettere.slice(0, -1);
      }
    }

    result = decinaLettere + unitaLettere;
  } else {
    result = `<ERROR: invalid input number: ${n}>`;
  }

  return result;
}

function iniziaConVocale(str: string): boolean {
  if (!str) return false; // Gestisce stringhe vuote
  const vocali = ["a", "e", "i", "o", "u"];
  const primoCarattere = str.trim().charAt(0).toLowerCase();
  return vocali.includes(primoCarattere);
}

function generaRandomInt(max: number): number {
  return Math.floor(Math.random() * max);
}

for (let i = 0; i < 50; i++) {
  const n: number = generaRandomInt(40);
  console.log(n + " => " + convertiInLettereNumeroXX(n));
}
