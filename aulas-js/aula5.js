// Funções

// ex1
    function dobro(n){
         return n*2;
    }

  console.log(dobro(7));

// ex2

function soma(a, b){
     return a + b;
}

function multiplica(c, d){
   return c * d;
}

const caixa = multiplica(6,7)
const gaveta = soma(5);

console.log(gaveta);
console.log(caixa);

// ex3

function saudacao(nome){
    return "Olá " + nome + "!";
}

console.log(saudacao(1));

// Ex4

function ehPar(n){
    if(n % 2 === 0){
        return true;
    }  else {return false}
}

console.log(ehPar(-9));

// Ex5

function classificarNota(nota){
    if(nota>=7){
        return "Aprovado"
    }else if(nota>=5){
        return "Recuperação"
    } else{return "Reprovado"}
}

console.log(classificarNota(11))

// Ex6



function somarAte(m){
    let som = 0;
   for(let i = 1; i<=m; i++){
    som = som + i;
    }
     return som;
}


console.log(somarAte(5));
console.log(somarAte(5));
console.log("");

// ex7

function contarPares(l){
    let i = 1;
    let pares = 0;
    while(i<=l){
      if(i % 2 === 0){
       pares = pares + 1; 
      }  
      i++
    }
    return pares;
}

console.log(contarPares(10));

console.log("");

// FizzBuzz

function fizzBuzz(n){
    if(n % 3 == 0 && n % 5 === 0){
        return "FizzBuzz";
    } else if(n % 3 === 0){
        return "Fizz";
    } else if (n % 5 === 0){
        return "Buzz";
    } else { return n}
}

for(let i = 1; i<=15; i++ ){
    console.log(fizzBuzz(i))
}
