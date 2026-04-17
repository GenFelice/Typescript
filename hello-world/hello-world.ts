console.log("Hello World!");

function saluto(msg: string) {
  console.log("Ciao " + msg);
}

saluto("Daniele");
// saluto(4);           // Errore!
saluto(String(4));

/*
Approfondimento tipi di base in TypeScript
*/

// Boolean
let fatto: boolean = true;

// dichiarazione implicita del tipo:
// la variabile assume il tipo del valore utilizzato
// per la sua inizializzazione
let fatto2 = false;

let fatto3: boolean;
fatto3 = true;

fatto2 = fatto3;

/*
 Number
*/
let anno: number = 2018;
// anno = "1970";      // Errore!

// String
let colore: string = "rosso";

// Array
let elenco: number[] = [1, 2, 3, 4];
let elenco2: Array<number> = [1, 2, 3, 4];

// Tupla
let indirizzo: [string, number];

indirizzo = ["Corso d'Augusto", 4];

let indirizzone: (string | number)[];

indirizzone = ["Daniele Arduini", "via Arno", 34, "interno 8"];

// Enum
enum Colore {
  Rosso,
  Giallo,
  Blu,
}
let c: Colore = Colore.Blu;

enum HTTPStatus {
  OK = 200,

  BAD_REQUEST = 400,
  NOT_AUTHENTICATED = 401,
  NOT_PERMITTED = 403,
  NOT_FOUND = 404,

  INTERNAL_SERVER_ERROR = 500,
}
let httpStatus: HTTPStatus;
httpStatus = HTTPStatus.OK;

if (httpStatus === HTTPStatus.OK) {
  console.log("Il server ha risposto con successo: httpStatus = ", httpStatus);
} else {
  console.log("Forse qualcosa è andato storto: httpStatus = ", httpStatus);
}

enum HTTPStatusMessage {
  OK = "200 - OK",

  BAD_REQUEST = "400 - Richiesta sbagliata",
  NOT_AUTHENTICATED = "401 - Non loggato",
  NOT_PERMITTED = "403 - Permesso negato",
  NOT_FOUND = "404 - Pagina non trovata",

  INTERNAL_SERVER_ERROR = "500 - Errore sul server",
}

let httpStatusMessage: HTTPStatusMessage;
httpStatusMessage = HTTPStatusMessage.OK;

console.log("httpStatusMessage = ", httpStatusMessage);

enum ColoreCSS {
  rosso = "#f00",
}

//
// Oggetto
//
let macchina: {
  marca: string;
  modello: string;
  anno: number;
};
macchina = {
  marca: "ford",
  modello: "S-Max",
  anno: 2009,
};

let macchina2 = {
  marca: "ford",
  modello: "S-Max",
  anno: 2009,
};

macchina2 = {
  marca: "Toyota",
  anno: 2026,
  modello: "Yaris",
};

let garage: {
  marca: string;
  modello: string;
  anno: number;
}[];

let garage2: Array<{
  marca: string;
  modello: string;
  anno: number;
}>;

garage = [macchina, macchina2];

let macchina3: {
  marca: string;
  modello: string;
  anno?: number;
} = {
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
let qualunque: any;
qualunque = 44;
qualunque = "ciao";
qualunque = true;
qualunque = Colore.Blu;

// null
let niente: null;
//niente = 4;
//niente = "33";
//niente = undefined;
niente = null;

// undefined
let nondefinita: undefined;
//nondefinita = 4;
//nondefinita = "33";
//nondefinita = null;
nondefinita = undefined;

//
// undefined "è diverso" da null
//

let a: string | null;
a = null;

console.log("com'è a? : ", a);

if (a === null) {
  console.log("a è null");
}

//
// void
//
let variabileVoid: void; // sulle variabili non ha senso!

// questa funzione non prevede return, quindi metto "(...): void"
function funzioneCheNonRitornaNulla(parametro1: string): void {
  console.log("funzioneCheNonRitornaNulla: parametro1=", parametro1);
  // return ...       // non previsto!
}

// questa funzione prevede un return, quindi metto il tipo corretto
function funzioneCheRitornaString(parametro1: string): string {
  console.log("funzioneCheRitornaString: parametro1=", parametro1);
  return "valore ritornato"; // previsto!
}

//
// Composizione dei tipi
//
let nome: string | null;

nome = null;
//nome = 4;
nome = "Daniele";

let variabileFacoltativa: string | boolean | null;
// variabileFacoltativa = Colore.Blu;
variabileFacoltativa = "ok";

//
// tipi di dato personalizzato
//

type Permissivo = string | boolean | number[] | null;

let variabileStrana: Permissivo;
variabileStrana = [1, 2, 3];
variabileStrana = "1, 2, 3";

// la composizione di tipo può essere utilizzata per consentire
// il valore di una variabile solo tra un numero finito di possibilità
type Status = "success" | "error" | "loading";

let statoProgramma: Status = "success";
// statoProgramma = "Error";              // Errore!
// statoProgramma = "errore";              // Errore!

type UserData = {
  id: number;
  firstName: string;
  lastName: string;
  birthDate?: string;
};
let user1: UserData = {
  id: 1,
  firstName: "Daniele",
  lastName: "Arduini",
  birthDate: "23/04/1970",
  //address: "fbsdfbds",
};

type Address = {
  address: string;
  city: string;
  country: string;
  state?: string;
};

let utenteOIndirizzo: UserData | Address;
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

type UserProfile = UserData & Address;
let userProfile: UserProfile;

userProfile = {
  id: 2,
  firstName: "Pinco",
  lastName: "Pallino",
  address: "via Flaminia, 33",
  city: "Rimini",
  country: "Italy",
};

userProfile.state = "RN";
// userProfile.provincia = "RN";       // Errore!

type WebUser = {
  account: {
    username: string;
    password: string;
  };

  personalData: UserData;
  addressList?: Address[];
};

let webuser: WebUser = {
  account: { username: "admin", password: "12345678" },
  personalData: {
    id: 3,
    firstName: "AAAA",
    lastName: "BBBB",
  },
  addressList: [],
};

//
// interface
//

type UtenteSito = {
  account: {
    username: string;
    password: string;
  };

  nome: string;
  cognome: string;
};
let utente: UtenteSito = {
  account: {
    username: "operatore",
    password: "nonlaso",
  },
  nome: "eeee",
  cognome: "bbbbb",
};

// variabili non completamente compatibili
// utente = webuser;

// ma se mi interessa solamente il sotto insieme di attributi
// comuni ai 2 diversi tipi, posso definire una "interface"
// che contiene gli attributi di mio interesse.
interface Account {
  account: {
    username: string;
    password: string;
  };
}

// supponiamo di dover scrivere una funzione che controlla
// se l'account (di un oggetto UtenteSito o di un WebUser)
// è un admin.

// Per fare il controllo su entrambi i tipi di dato
// dovrei scrivare 2 funzioni praticamente identiche salvo
// il tipo di parametro accettato.
function controllaAdminUtenteSito(u: UtenteSito): boolean {
  if (u.account.username === "admin" && u.account.password === "12345678") {
    return true;
  } else {
    return false;
  }
}

function controllaAdminWebUser(u: WebUser): boolean {
  if (u.account.username === "admin" && u.account.password === "12345678") {
    return true;
  } else {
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
function controllaAdmin(u: Account): boolean {
  if (u.account.username === "admin" && u.account.password === "12345678") {
    return true;
  } else {
    return false;
  }
}
controllaAdmin(utente);
controllaAdmin(webuser);

// controllaAdmin(macchina); // errore, giustamente!

//
// anche le funzioni sono dei tipi di dato
//

function somma(a: number, b: number): number {
  return a + b;
}
function sottrazione(a: number, b: number): number {
  return a - b;
}
function moltiplicazione(a: number, b: number): number {
  return a * b;
}
function inverti(a: number): number {
  return -a;
}

type OP = (a: number, b: number) => number;

let operazione: OP = somma;
console.log("Somma: ", operazione(3, 6));

// operazione = inverti;
// console.log("Inversione: ", operazione(3));         // Errore!

interface IOpAndMore {
  name: string;
  operation: (a: number, b: number) => number;
}

type OpAndMore = {
  name: string;
  operation: (a: number, b: number) => number;
};

let om: OpAndMore = {
  name: "somma",
  operation: somma,
};
console.log(om.name, om.operation(2, 5));

//funzioni "anonime/funzioni freccia"
//sono funz che definisce a volo ma non interessa nome

om.operation = function asgah(a: number, b: number): number {
  return a - b;
};

om.operation = (a: number, b: number): number => {
  return a - b;
};

//let r = sottrazione(4, 5);
console.log(om.name, om.operation(2, 5));

// il vantaggio maggiore nell'avere la possibilità di passare delle funzioni
// come parametro lo si può apprezzare nelle funzioni:

function stampaQualcosa(): void {
  console.log("Questo messaggio arriverà dopo 10 secondi");
}
setTimeout(stampaQualcosa, 10000);
// o in alternativa, in maniera più compatta
setTimeout(() => {
  console.log("Questo messaggio arriverà dopo 10 secondi");
}, 10000);

console.log("Questo messaggio arriverà subito");
//PER ESEGUIRE Typescript
//1. tsc hello-world.ts
//2. js  hello-world.ts