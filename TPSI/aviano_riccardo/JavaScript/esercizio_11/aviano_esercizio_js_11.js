let Automobile = function (marca, modello, carburante, marce, optional) {
    (this.marca = marca),
    (this.modello = modello);
    (this.carburante = carburante);
    (this.marce = marce);
    (this.optional = optional);
    (this.speak = function () {
        console.log(`Hai ordinato la macchina di casa: ${this.marca}, modello: ${this.modello}, tipo di carburante: ${this.carburante}, marce: ${this.marce}, quantità optional: ${this.optional}`);
    });
};

let macchina1 = new Automobile('Mercedes', 'Classe A 180D', 'Diesel', '6', 'Full optional');
let macchina2 = new Automobile('BMW', 'M4', 'Benzina', '6', 'Full optional');

macchina1.speak();
macchina2.speak();