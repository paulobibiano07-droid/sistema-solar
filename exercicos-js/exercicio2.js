// Exercicos de Repetições

for (let i = 1; i <= 10; i++) {
    console.log(i);
};

console.log("");

// 

for (let i = 10; i >= 1; i--) {
    console.log(i);
};

console.log("");

// 


for (let i = 3; i <= 30; i += 3) {
    console.log(i);
};

// 

let soma = 0;

for (let i = 2; i <= 100; i += 2) {
    if(i % 2 === 0) {
    soma = i + soma;
} };

console.log(soma);

// 

let multiplicacao = 7;

for (let i = 1; i <= 10; i++) {
    console.log(`${multiplicacao} x ${i} = ${multiplicacao * i}`);
}

// 

let n = 1;

while(n<1000){
    console.log(n);
    n = n * 2;
}

// 
for(let i = 1; i <= 20; i++){
    if(i % 5 === 0) continue;
    if(i===17) break;
    console.log(i);
}

// 

for(let i = 1; i <= 15; i++){
    if(i % 3 === 0 && i % 5 === 0){
        console.log("FizzBuzz");
    } else if( i % 3 === 0){
        console.log("Fizz");
    } else  if( i % 5 === 0){
        console.log("Buzz");
    } else {
        console.log(i);
    }
}

// for
let contador = 0;

 for (let i = 1; i <= 50; i++) {
    if (i % 2 === 0) {
        contador++;
    }
 }
console.log(contador);

// while

let y = 1;
 let contador2 = 0;
while (y <= 50) {
    if(y % 2 === 0) {
        contador2++;
    }
    y++;
}
console.log(contador2);




