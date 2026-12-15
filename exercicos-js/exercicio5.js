// Exercios de metodos de array

// 1

// const a = [1, 2, 3, 4, 5];
// const r = a.map(n => n + 1).filter(n => n > 3);
// console.log(r);
// console.log(a);

// 2

// const a = [1, 2, 3];
// const r = a.map(n => {
//   n * 2;
// });
// console.log(r);

// 3

function soDobroDosPares(lista){
    return lista.filter((n) => n % 2 === 0).map((n) => n * 2);
}

console.log(soDobroDosPares([1, 2, 3, 4]));

//  4

function contarMaiores(lista,limite){
    return lista.filter((n) => n > limite).length
};

console.log(contarMaiores([2,3,4,5,6],2));

