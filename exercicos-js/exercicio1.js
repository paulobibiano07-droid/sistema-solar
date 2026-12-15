// Condicionais

const idade = 17;

if (idade >= 18) {
  console.log("Você é maior de idade.");
} else {
  console.log("Você é menor de idade.");
}

// 

const nota = x;

if (nota >=7){
    console.log("Aprovado");
} else if (nota >= 5 && nota < 7) {
    console.log("Recuperação");
} else {
    console.log("Reprovado");
};

// 


const numero = y;

if (numero > 0) {
    console.log("Número positivo");
} else if (numero < 0) {
    console.log("Número negativo");
} else {
    console.log("Número é zero");
};

// 

if (numero % 2 === 0) {
    console.log("Número par");
} else if (numero % 2 !== 0) {
    console.log("Número ímpar");
};

// Condicionais com switch

const diaDaSemana = z;

switch (diaDaSemana) {
    case 1:
        console.log("Domingo");break;
    case 2:
        console.log("Segunda-feira");break;
    case 3:
        console.log("Terça-feira");break;
    case 4:
        console.log("Quarta-feira");break;
    case 5:
        console.log("Quinta-feira");break;
    case 6:
        console.log("Sexta-feira");break;
    case 7:
        console.log("Sábado");break;
    default:
        console.log("Dia da semana inválido");
};

// Condicionais com Ternário

console.log(idade >= 18) ? ("Você é maior de idade.") : ("Você é menor de idade.");

// 


const temCarteira = false;

if(idade >= 18 && temCarteira){
    console.log("Você pode dirigir.");
} else {
    console.log("Você não pode dirigir.");
};