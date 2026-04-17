console.log("Hello World!");
function saluto(msg) {
    console.log("Ciao " + msg);
}
saluto("Daniele");
// saluto(4);           // Errore!
saluto(String(4));
/*
Approfondimento tipi di base in TypeScript
*/
// Boolean
var fatto = true;
// dichiarazione implicita del tipo:
// la variabile assume il tipo del valore utilizzato
// per la sua inizializzazione
var fatto2 = false;
var fatto3;
fatto3 = true;
fatto2 = fatto3;
/*
 Number
*/
var anno = 2018;
// anno = "1970";      // Errore!
// String
var colore = "rosso";
// Array
var elenco = [1, 2, 3, 4];
var elenco2 = [1, 2, 3, 4];
// Tupla
var indirizzo;
indirizzo = ["Corso d'Augusto", 4];
var indirizzone;
indirizzone = ["Daniele Arduini", "via Arno", 34, "interno 8"];
// Enum
var Colore;
(function (Colore) {
    Colore[Colore["Rosso"] = 0] = "Rosso";
    Colore[Colore["Giallo"] = 1] = "Giallo";
    Colore[Colore["Blu"] = 2] = "Blu";
})(Colore || (Colore = {}));
var c = Colore.Blu;
var HTTPStatus;
(function (HTTPStatus) {
    HTTPStatus[HTTPStatus["OK"] = 200] = "OK";
    HTTPStatus[HTTPStatus["BAD_REQUEST"] = 400] = "BAD_REQUEST";
    HTTPStatus[HTTPStatus["NOT_AUTHENTICATED"] = 401] = "NOT_AUTHENTICATED";
    HTTPStatus[HTTPStatus["NOT_PERMITTED"] = 403] = "NOT_PERMITTED";
    HTTPStatus[HTTPStatus["NOT_FOUND"] = 404] = "NOT_FOUND";
    HTTPStatus[HTTPStatus["INTERNAL_SERVER_ERROR"] = 500] = "INTERNAL_SERVER_ERROR";
})(HTTPStatus || (HTTPStatus = {}));
var httpStatus;
httpStatus = HTTPStatus.OK;
if (httpStatus === HTTPStatus.OK) {
    console.log("Il server ha risposto con successo: httpStatus = ", httpStatus);
}
else {
    console.log("Forse qualcosa è andato storto: httpStatus = ", httpStatus);
}
var HTTPStatusMessage;
(function (HTTPStatusMessage) {
    HTTPStatusMessage["OK"] = "200 - OK";
    HTTPStatusMessage["BAD_REQUEST"] = "400 - Richiesta sbagliata";
    HTTPStatusMessage["NOT_AUTHENTICATED"] = "401 - Non loggato";
    HTTPStatusMessage["NOT_PERMITTED"] = "403 - Permesso negato";
    HTTPStatusMessage["NOT_FOUND"] = "404 - Pagina non trovata";
    HTTPStatusMessage["INTERNAL_SERVER_ERROR"] = "500 - Errore sul server";
})(HTTPStatusMessage || (HTTPStatusMessage = {}));
var httpStatusMessage;
httpStatusMessage = HTTPStatusMessage.OK;
console.log("httpStatusMessage = ", httpStatusMessage);
var ColoreCSS;
(function (ColoreCSS) {
    ColoreCSS["rosso"] = "#f00";
})(ColoreCSS || (ColoreCSS = {}));
//
// Oggetto
//
var macchina;
macchina = {
    marca: "ford",
    modello: "S-Max",
    anno: 2009,
};
var macchina2 = {
    marca: "ford",
    modello: "S-Max",
    anno: 2009,
};
macchina2 = {
    marca: "Toyota",
    anno: 2026,
    modello: "Yaris",
};
var garage;
var garage2;
garage = [macchina, macchina2];
var macchina3 = {
    marca: "Tesla",
    modello: "Y",
};
// questo è un errore perché non compatibile: anno potrebbe essere undefined
// macchina = macchina3;            // Errore!
macchina = {
    // modo alternativo per sopperire all'errore
    marca: macchina3.marca,
    modello: macchina3.modello,
    anno: -1,
};
// Questo è permesso perché l'assegnazione è compatibile
macchina3 = macchina;
//
// null, undefined, any, void
//
// any
var qualunque;
qualunque = 44;
qualunque = "ciao";
qualunque = true;
qualunque = Colore.Blu;
// null
var niente;
//niente = 4;
//niente = "33";
//niente = undefined;
niente = null;
// undefined
var nondefinita;
//nondefinita = 4;
//nondefinita = "33";
//nondefinita = null;
nondefinita = undefined;
//
// undefined "è diverso" da null
//
var a;
a = null;
console.log("com'è a? : ", a);
if (a === null) {
    console.log("a è null");
}
//
// void
//
var variabileVoid; // sulle variabili non ha senso!
// questa funzione non prevede return, quindi metto "(...): void"
function funzioneCheNonRitornaNulla(parametro1) {
    console.log("funzioneCheNonRitornaNulla: parametro1=", parametro1);
    // return ...       // non previsto!
}
// questa funzione prevede un return, quindi metto il tipo corretto
function funzioneCheRitornaString(parametro1) {
    console.log("funzioneCheRitornaString: parametro1=", parametro1);
    return "valore ritornato"; // previsto!
}
//
// Composizione dei tipi
//
var nome;
nome = null;
//nome = 4;
nome = "Daniele";
var variabileFacoltativa;
// variabileFacoltativa = Colore.Blu;
variabileFacoltativa = "ok";
var variabileStrana;
variabileStrana = [1, 2, 3];
variabileStrana = "1, 2, 3";
var statoProgramma = "success";
var user1 = {
    id: 1,
    firstName: "Daniele",
    lastName: "Arduini",
    birthDate: "23/04/1970",
    //address: "fbsdfbds",
};
var utenteOIndirizzo;
utenteOIndirizzo = {
    id: 1,
    firstName: "Tizio",
    lastName: "Pompilio",
    birthDate: "23/04/10",
    //address: "fbsdfbds",
};
utenteOIndirizzo = {
    id: 1,
    firstName: "Tizio",
    lastName: "Pompilio",
    birthDate: "23/04/10",
    //address: "fbsdfbds",
    // address: "via Flaminia, 33"      // Errore?
};
var userProfile;
userProfile = {
    id: 2,
    firstName: "Pinco",
    lastName: "Pallino",
    address: "via Flaminia, 33",
    city: "Rimini",
    country: "Italy",
};
userProfile.state = "RN";
var webuser = {
    account: { username: "admin", password: "12345678" },
    personalData: {
        id: 3,
        firstName: "AAAA",
        lastName: "BBBB",
    },
    addressList: [],
};
var utente = {
    account: {
        username: "operatore",
        password: "nonlaso",
    },
    nome: "eeee",
    cognome: "bbbbb",
};
// supponiamo di dover scrivere una funzione che controlla
// se l'account (di un oggetto UtenteSito o di un WebUser)
// è un admin.
// Per fare il controllo su entrambi i tipi di dato
// dovrei scrivare 2 funzioni praticamente identiche salvo
// il tipo di parametro accettato.
function controllaAdminUtenteSito(u) {
    if (u.account.username === "admin" && u.account.password === "12345678") {
        return true;
    }
    else {
        return false;
    }
}
function controllaAdminWebUser(u) {
    if (u.account.username === "admin" && u.account.password === "12345678") {
        return true;
    }
    else {
        return false;
    }
}
controllaAdminUtenteSito(utente);
// controllaAdminUtenteSito(webuser);   // errore
controllaAdminWebUser(webuser);
// controllaAdminWebUser(utente);  // errore
// utilizzando l'interfaccia che comprende i campi identici
// tra i 2 tipi, posso definire una unica funzione che accetta
// come parametro un oggetto dell'interfaccia
function controllaAdmin(u) {
    if (u.account.username === "admin" && u.account.password === "12345678") {
        return true;
    }
    else {
        return false;
    }
}
controllaAdmin(utente);
controllaAdmin(webuser);
// controllaAdmin(macchina); // errore, giustamente!
//
// anche le funzioni sono dei tipi di dato
//
function somma(a, b) {
    return a + b;
}
function sottrazione(a, b) {
    return a - b;
}
function moltiplicazione(a, b) {
    return a * b;
}
function inverti(a) {
    return -a;
}
var operazione = somma;
console.log("Somma: ", operazione(3, 6));
var om = {
    name: "somma",
    operation: somma,
};
console.log(om.name, om.operation(2, 5));
//funzioni "anonime/funzioni freccia"
//sono funz che definisce a volo ma non interessa nome
om.operation = function asgah(a, b) {
    return a - b;
};
om.operation = function (a, b) {
    return a - b;
};
//let r = sottrazione(4, 5);
console.log(om.name, om.operation(2, 5));
// il vantaggio maggiore nell'avere la possibilità di passare delle funzioni
// come parametro lo si può apprezzare nelle funzioni:
function stampaQualcosa() {
    console.log("Questo messaggio arriverà dopo 10 secondi");
}
setTimeout(stampaQualcosa, 10000);
// o in alternativa, in maniera più compatta
setTimeout(function () {
    console.log("Questo messaggio arriverà dopo 10 secondi");
}, 10000);
console.log("Questo messaggio arriverà subito");
//PER ESEGUIRE Typescript
//1. tsc hello-world.ts
//2. js  hello-world.ts
