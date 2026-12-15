// forEach

const numeros = [3, 8, 1, 6, 4];

numeros.forEach(function(numero){
    console.log(numero)
});

// 

numeros.forEach((numero, i) => {
    console.log(`Posição ${i}: ${numero}`)
})

// 
let total = 0;

numeros.forEach((numero) =>{
    total = total + numero ;
})

console.log(total)


// 

let contador = 0;

numeros.forEach((n) =>{
    if(n % 2 === 0){
        contador = contador + 1;
    }
})

console.log(contador);

let contador2 = 0;

const numeros2 = [2,4,6]

numeros2.forEach((n) =>{
    if(n % 2 === 0){
        contador2 = contador2 + 1;
    }
})

console.log(contador2);

const numeros3 = [1,3,5]

let contador3 = 0;

numeros3.forEach((n) =>{
    if(n % 2 === 0){
        contador3 = contador3 + 1;
    }
})

console.log(contador3);

console.log("")


// 


function contaPares(lista){
    let contador = 0;
    lista.forEach((n) => {
        if (n%2 === 0){
            contador = contador + 1;
        };
        
    })

  return contador
};

console.log(contaPares([3, 8, 1, 6, 4]));
console.log(contaPares([2,4,6]));
console.log(contaPares([1,3,5]));

