// Exercicios de array

// 1
// const nums = [5, 10, 15, 20];
// const a = nums.filter(n => n >= 10);
// const b = a.map(n => n / 5);
// console.log(a, b, nums);

// 2

function triplos (lista){
    return lista.map(n => n * 3);
}


// 3

function somarPositivos (lista){
    let acc = 0;
     lista.filter(n => n > 0)
     .forEach( n => acc = acc + n);
     return acc;
}
console.log(somarPositivos([3,-2,5,0,-1])); 

// 5

function dobrarBaratos (precos, limite){
  return  precos.filter(n => n < limite)
    .map(n => n * 2);
    
}

console.log(dobrarBaratos([10, 50, 30, 80], 40));

// Exerrcicio bonus de array

function quadrados(lista){
    let igual = [];
    lista.forEach(n => igual.push(n * n));
    return igual;
}

console.log(quadrados([1, 2, 3]));