
// conteúdo da Seção Planetas 
const astros = [
{nome: "Mercúrio ", classe: "mercurio", diametro: 4879, luas: 0},
{nome: "Vênus", classe: "venus", diametro: 12104, luas: 0},
{nome: "Terra", classe: "terra",diametro: 12742, luas: 1},
{nome: "Marte", classe: "marte",diametro:6779, luas: 2 },
{nome: "Jupiter", classe:"jupiter", diametro: 139820, luas: 115},
{nome: "Saturno ", classe:"saturno", diametro: 116460, luas:292},
{nome:"Urano", classe:"urano", diametro:50724, luas:29},
{nome:"Netuno ", classe:"netuno", diametro:49244, luas: 16}
];
//Criação da Seção Planetas 
const secao = document.querySelector("#planetas");
//Criação do conteúdo da Seção planetas 
for (let i = 0; i< astros.length; i++) { 

const astro = astros[i];

const card = document.createElement("article");

const desenho = document.createElement("div");
desenho.className = "astro " + astro.classe;

const h3 = document.createElement("h3");
h3.textContent = astro.nome;

const lista = document.createElement("ul");

const distancia = document.createElement("li");
distancia.textContent = "Diâmetro: " + astro.diametro.toLocaleString("pt-BR");

const satelites = document.createElement("li");
satelites.textContent = "Luas: " + astro.luas;


card.appendChild(desenho);
card.appendChild(h3);
lista.appendChild(distancia);
lista.appendChild(satelites);
card.appendChild(lista);
secao.appendChild(card);
}





