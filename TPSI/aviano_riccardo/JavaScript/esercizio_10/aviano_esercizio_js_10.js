const utente = {
    nome: 'Mario',
    cognome: 'Rossi',
};

const key = Object.keys(utente);

for (let variable = 0; variable < key.length; variable++) {
    console.log(`${key[variable]}: ${utente[key[variable]]}`);
}