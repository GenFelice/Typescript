//
// Definizione delle interfacce dei dati che recupereremo dal server
//
export interface User {
  id: number;
  user: string;
  pass: string;
  firstName: string;
  lastName: string;
}

export interface Document {
  id: number;
  userId: number;
  fileName: string;
}

//
// Simulazione del database
//

// elenco degli utenti
const userList: User[] = [
  {
    id: 1,
    user: "daniele.arduini",
    pass: "password1",
    firstName: "Daniele",
    lastName: "Arduini",
  },
  {
    id: 2,
    user: "nicola.montebelli",
    pass: "password2",
    firstName: "Nicola",
    lastName: "Montebelli",
  },
  {
    id: 3,
    user: "fabio.caralli",
    pass: "password3",
    firstName: "Fabio",
    lastName: "Caralli",
  },
];

const documentList: Document[] = [
  { id: 1, userId: 1, fileName: "daniele/doc1.txt" },
  { id: 2, userId: 1, fileName: "daniele/doc2.txt" },
  { id: 3, userId: 1, fileName: "daniele/doc3.txt" },
  { id: 4, userId: 2, fileName: "nicola/doc4.txt" },
  { id: 5, userId: 2, fileName: "nicola/doc5.txt" },
  { id: 6, userId: 3, fileName: "fabio/doc6.txt" },
  { id: 7, userId: 3, fileName: "fabio/doc7.txt" },
  { id: 8, userId: 3, fileName: "fabio/doc8.txt" },
];

/**
 * Chiamata che simula il login effettuato sul server
 *
 * @param user
 * @param pass
 */
export function eseguiLogin(username: string, password: string): Promise<User> {
  return new Promise((resolve, reject) => {
    const loginTask = () => {
      // cerco all'interno dell'elenco utenti l'indice dell'elemento
      // che ha il campo user uguale a quello fornito come parametro
      const index = userList.findIndex((u) => {
        if (u.user === username && u.pass === password) return true;
        else return false;
      });
      if (index >= 0) {
        const user = userList[index];
        resolve(user);
      } else {
        reject("ERRORE: login fallito.");
      }
    };
    // uso setTimeout() per simulare un ritardo nella chiamata al server

    setTimeout(loginTask, Math.random() * 2 * 1000);
  });
}
