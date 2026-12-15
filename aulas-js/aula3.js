import "./style.css"

// If ,else ,else if

let nota = 2;

if(nota > 0 && nota == 10){
    console.log("A");
}  else if(nota == 9 || nota >= 9){
    console.log("B");
} else if(nota == 7 || nota >= 7){
    console.log("C");
} else if(nota == 5 || nota >= 5){
    console.log("D");
} else {console.log("E")};

// Switch
let dia = 7.01;

    switch(dia){
        case 1: 
            console.log("Domingo");
            break;
        case 2:
            console.log("Segunda-feira");
            break;
        case 3:
            console.log("Terça-feira");
            break;
        case 4:
            console.log("Quarta-feira");
            break;
        case 5:
            console.log("Quinta-feira");
            break;
        case 6:
            console.log("Sexta-feira");
            break;
        case 7:
            console.log("Sábado");
            break;
        default:
            console.log("Dia inválido");
    }

    // 

    const number = parseInt(prompt("Digite um número:"));

    alert(number % 2 === 0 ? "Par" : "Ímpar");