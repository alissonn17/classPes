class Pessoa{
    constructor(name, age, height){
        this.name = name;
        this.age = age;
        this.height = height;
    }
    dataPessoa(){
        return "Individuo de nome " + this.name + ", idade " + this.age + " e altura " + this.height + "m.";
    }
}

Nolan = new Pessoa("Nolan", 26, 1.78);

console.log(Nolan.dataPessoa());