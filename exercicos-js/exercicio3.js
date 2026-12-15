// Array

// 
const nota = [7, 5, 9, 4];

console.log(nota[0]);
console.log(nota[3]);
console.log(nota.length);

nota.push(10);
nota.push(1);

console.log(nota[nota.length-1])
console.log(nota);

//  com for

for( let i = 0; i < nota.length; i++){
 console.log(`Nota ${i+1} : ${nota[i]}`);
}

// Com função

function maior(lista){
    let maiorValor = lista[0];

    for(let i = 0; i< lista.length; i++){

        if(lista[i] > maiorValor){
            maiorValor = lista[i]
        }
    }
    return maiorValor;
}

console.log(maior([3, 8, 1]));
console.log(maior([20]));
console.log(maior([-5, -2, -9]));

// 

const numeros = [0,1,2,3,4,5,6,7,8,9,10];

function contarPar(number){
    let contador = 0;

    for(let i = 0; i<number.length;i++){
        if(number[i] % 2 === 0){
            contador = contador + 1
        }
    }
    return contador;
}

console.log(contarPar(numeros));

console.log(contarPar([2,4]));
console.log(contarPar([1,3,5]));
