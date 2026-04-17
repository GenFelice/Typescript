"use strict";
/*
Esercizio 01
------------

Utilizzando il linguaggio TypeScript, si chiede di:

- creare un file `esercizio-01.ts`
- all'interno del file definire una funzione con nome `convertiInLettereNumeroX` che
  accetta come parametro un numero compreso tra 0 e 9 e ne restituisce la stringa che
  rappresenta il numero in lettere nella lingua italiana.

Esempi:

- passando il numero 0 deve restituire la stringa 'zero'
- passando il numero 1 deve restituire la stringa 'uno'
 ...
- passando il numero 9 deve restituire la stringa 'nove'
*/
Object.defineProperty(exports, "__esModule", { value: true });
exports.convertiInLettereNumeroX_switch = convertiInLettereNumeroX_switch;
exports.convertiInLettereNumeroX = convertiInLettereNumeroX;
function convertiInLettereNumeroX_switch(n) {
    let result = "";
    // controlla che il numero fosse di una cifra
    // TODO: aggiungere controllo che:
    //       - n tra 0 e 9
    //       - n intero
    if (n < 0 || n > 9) {
        return "ERRORE: il numero passato è: " + n;
    }
    // in base al numero ritorno la stringa corrispondente...
    // ... usando switch
    switch (n) {
        case 0:
            result = "zero";
            break;
        case 1:
            result = "uno";
            break;
        case 2:
            result = "due";
            break;
        case 3:
            result = "tre";
            break;
        case 4:
            result = "quattro";
            break;
        case 5:
            result = "cinque";
            break;
        case 6:
            result = "sei";
            break;
        case 7:
            result = "sette";
            break;
        case 8:
            result = "otto";
            break;
        case 9:
            result = "nove";
            break;
        default:
            result = "";
    }
    return result;
}
function convertiInLettereNumeroX(n) {
    let result = "";
    // controlla che il numero fosse di una cifra
    //       - n tra 0 e 9
    //       - n intero
    // in base al numero ritorno la stringa corrispondente...
    // ... usando array
    let unitWords = [
        "zero",
        "uno",
        "due",
        "tre",
        "quattro",
        "cinque",
        "sei",
        "sette",
        "otto",
        "nove",
    ];
    if (Number.isInteger(n) && n >= 0 && n <= 9 && unitWords[n]) {
        result = unitWords[n];
    }
    else {
        result = `<ERROR: invalid input number: ${n}`;
    }
    return result;
}
for (let i = 0; i < 10; i++) {
    const n = Math.floor(Math.random() * 10);
    console.log("array: " + n + " => " + convertiInLettereNumeroX(n));
    console.log("switch: " + n + " => " + convertiInLettereNumeroX_switch(n));
    console.log("");
}
//# sourceMappingURL=esercizio-01.js.map