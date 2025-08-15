var Pessoa = /** @class */ (function () {
    function Pessoa(name, age, height) {
        this.name = name;
        this.age = age;
        this.height = height;
    }
    Pessoa.prototype.dataPessoa = function () {
        return "Individuo de nome " + this.name + ", idade " + this.age + " e altura " + this.height + "m.";
    };
    return Pessoa;
}());
var Nolan = new Pessoa("Nolan", 26, 1.78);
console.log(Nolan.dataPessoa());
