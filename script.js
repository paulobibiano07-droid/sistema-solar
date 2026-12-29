
// conteúdo da Seção Planetas 
const sistemaSolar = [
{nome: "Sol", secao:"sol", classe:"sol", diametro:1392700, luas:"0"},
{nome: "Mercúrio ",secao: "planetas", classe: "mercurio", diametro: 4879, luas: 0},
{nome: "Vênus",secao:"planetas", classe: "venus", diametro: 12104, luas: 0},
{nome: "Terra",secao:"planetas", classe: "terra",diametro: 12742, luas: 1},
{nome: "Marte",secao:"planetas", classe: "marte",diametro:6779, luas: 2 },
{nome: "Jupiter",secao:"planetas", classe:"jupiter", diametro: 139820, luas: 115},
{nome: "Saturno ",secao:"planetas", classe:"saturno", diametro: 116460, luas:292},
{nome:"Urano",secao:"planetas",classe:"urano", diametro:50724, luas:29},
{nome:"Netuno ",secao:"planetas", classe:"netuno", diametro:49244, luas: 16},
{nome:"Vesta",secao:"asteroides",classe:"asteroides-a",diametro:525,luas:0},
{nome:"Palas",secao:"asteroides",classe:"asteroides-b",diametro:512,luas:0}
];


//Criação da função da criação de cada card

function criarCard(astro) {
    const secao = document.querySelector("#" + astro.secao);
    const card = document.createElement("article");
    const circulo = document.createElement("div");
    circulo.className ="astro " + astro.classe;
    const titulo = document.createElement("h3");
    titulo.textContent = astro.nome;
    const lista = document.createElement("ul");
    const distancia = document.createElement("li");
    distancia.textContent = "Diâmetro: " + 
    astro.diametro.toLocaleString("pt-BR")
    const satelites = document.createElement("li");
    satelites.textContent ="Luas: " +  astro.luas;
    
    secao.appendChild(card);
    card.appendChild(circulo);
    card.appendChild(titulo);
    card.appendChild(lista);
    lista.appendChild(distancia);
    lista.appendChild(satelites);
  
}

// Fazendo a repetição 

sistemaSolar.forEach(criarCard)






