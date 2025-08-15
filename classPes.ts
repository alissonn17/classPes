class Pessoa{
    name: string;
    age: number;
    height: number;
    constructor(name: string, age: number, height: number){
        this.name = name;
        this.age = age;
        this.height = height;
    }
    dataPessoa():string{
        return "Individuo de nome " + this.name + ", idade " + this.age + " e altura " + this.height + "m.";
    }
}

const Nolan = new Pessoa("Nolan", 26, 1.78);
console.log(Nolan.dataPessoa());