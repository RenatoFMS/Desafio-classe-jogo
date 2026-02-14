class hero {
   constructor(nome, idade, tipo) {
    this.nome = nome;
    this.idade = idade;
    this.tipo = tipo;
   }

   atacar() {
    let ataque = "";

    if (this.tipo === "mago") {
        ataque = "magia";
    } else if (this.tipo === "guerreiro") {
        ataque = "espada";
    } else if (this.tipo === "monge") {
        ataque = "artes marciais";
    } else if (this.tipo === "ninja") {
        ataque = "shuriken";
    } else {
        ataque = "mão";
    }

    console.log(`O ${this.tipo} atacou usando ${ataque}`);
   }
}
let heroi1 = new hero("Golias", "42", "guerreiro");
let heroi2 = new hero("rumer", "21", "ninja");
let heroi3 = new hero("lucar", "25", "esquiador");
let heroi4 = new hero("ester", "45", "mago");
let heroi5 = new hero("peter", "51", "monge");

heroi1.atacar();
heroi2.atacar();
heroi3.atacar();
heroi4.atacar();
heroi5.atacar();