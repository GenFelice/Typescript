import { eseguiLogin, User } from "./esempio_pro2";

let login: Promise<User> = eseguiLogin("daniele.arduini", "passwordSbagliata");

login
  .then((u) => {
    console.log(
      "(1) Login effettuato correttamente con l'utente: " +
        u.firstName +
        " " +
        u.lastName,
    );
  })
  .catch((err) => console.error("(1) login fallito: " + err));

let login2: Promise<User> = eseguiLogin("daniele.arduini", "password1");

login2
  .then((u) => {
    console.log(
      "(2) Login effettuato correttamente con l'utente: " +
        u.firstName +
        " " +
        u.lastName,
    );
  })
  .catch((err) => console.error("(2) login fallito: " + err));
