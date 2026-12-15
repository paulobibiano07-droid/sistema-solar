// metodo map()

// 
// const valores = [5, 10, 15, 20];

// const dobrados = valores.map((n)=>{
//     return n * 2;
// }
// )

// console.log(dobrados);

// 
// const nomes = ["Ana", "Bruno", "Carla"];

// const saudacao = nomes.map((no)=>{


//     return "Olá " + no;
// });

// console.log(saudacao);

// 

// const compras = ["arroz", "feijão", "café"];

// const indice = compras.map((produto, posicao) =>{
//     return (posicao + 1) + ". " + produto;
// });

// console.log(indice);

// 

// const lista = [1, 2, 3];
// const resultado = lista.map((n) => {
//   n * 10;
// });
// console.log(resultado);

// 

function aplicarDescontos(precos, porcentagem){
  return  precos.map((precos) =>{
    const desconto = precos * porcentagem / 100;
     return precos - desconto;
} );
};

 console.log(aplicarDescontos([100,50,20],10));