// metodos filter com metodo foreach com push

// 1
const idades = [12,18,25,15,30,17];

const maiores = idades.filter((m) => m >= 18);

console.log(maiores);

// 2

const nomes = ['Ana', 'Bruno', 'Carlos', 'Lia', 'Bia'];

const nomesComMaisLetras= nomes.filter((n) => n.length > 3);
console.log(nomesComMaisLetras);

// 3

const maiores2 = idades.filter((M)=>{
    return M >= 18;
})
console.log(maiores2);

// 4

function aprovados(notas){
    return notas.filter((nota) => nota >= 6);
};

console.log(aprovados([5, 7, 4, 9, 6]));

// 5

const precos = [30, 80, 45, 120, 60];

const precosFiltrados = precos
.filter((p) => p > 50)
.map((p) => p * 0.9);


console.log(precosFiltrados);
