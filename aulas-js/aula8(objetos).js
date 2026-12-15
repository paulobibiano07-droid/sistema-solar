// Objetos

// 1
const aluno ={
    nome: "Paulo",
    idade: 19,
    curso: "Computação",
}

console.log(aluno.nome);
console.log(aluno.curso);
console.log(aluno["curso"]);

// 2
aluno.idade = 22;
aluno.cidade = "São Paulo";

console.log(aluno);

// // 3

// const carro = {marca: "Fiat", ano: 2015};

// console.log(carro.modelo);
// console.log(carro.ano + 1);
// console.log(carro.ano );

// // 4

// const livro ={
//     titulo : "Dom Casmurro",
//     paginas : 256
// };

// livro.paginas = 300;

// livro = {titulo: "Iracema"}

// console.log(livro);

// 5

const contaBancario = {
    titular: "Maria",
    saldo: 3000,
    depositar: function(valor){
        this.saldo = this.saldo + valor;
        return this.saldo;
    }
}

console.log(contaBancario.depositar(50));
console.log(contaBancario.depositar(50));
