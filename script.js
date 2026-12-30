
// conteúdo da Seção Planetas 
const sistemaSolar = [
{nome: "Sol", secao:"sol", classe:"sol", diametro:1392700, luas:"0",texto:"A Estrela que ocupa quase toda a massa do Sistema Solar"},
{nome: "Mercúrio",secao: "planetas", classe: "mercurio", diametro: 4879, luas: 0,texto: "O planeta mais próximo do Sol."},
{nome: "Vênus",secao:"planetas", classe: "venus", diametro: 12104, luas: 0,texto: "O planeta mais quente do Sistema Solar."},
{nome: "Terra",secao:"planetas", classe: "terra",diametro: 12742,texto:"O Planeta que tem vida e desejo", luas: 1,},
{nome: "Marte",texto:"O Planeta que tem o maior Vulcão do Sistema Solar",secao:"planetas", classe: "marte",diametro:6779, luas: 2 },
{texto:"O maior planeta do sistema solar, cuja a mancha que é uma tempestade, é maior que o tamanho da Terra",nome: "Júpiter",secao:"planetas", classe:"jupiter", diametro: 139820, luas: 115},
{nome: "Saturno",secao:"planetas", classe:"saturno", diametro: 116460, luas:292,texto:"O planeta com os maiores anéis do sistema solar, e tem a maior quantidade de luas"},
{nome:"Urano",secao:"planetas",classe:"urano", diametro:50724, luas:29, texto:"O planeta que é cruzado em 98° graus , ou seja, de lado"},
{nome:"Netuno",secao:"planetas", classe:"netuno", diametro:49244, luas: 16, texto:"o planeta que tem mais ventania, mesmo estando bem distante do Sol"},
{nome:"Vesta",secao:"asteroides",classe:"asteroides-a",diametro:525,luas:0, texto:"o asteroide mais brilhante visto na Terra"},
{nome:"Palas",secao:"asteroides",classe:"asteroides-b",diametro:512,luas:0, texto:"o asteroide que assim como Urano é inclinado de lado"}
];


//Criação da função da criação de cada card

function criarCard(astro) {
    const secao = document.querySelector("#" + astro.secao);
    const card = document.createElement("article");
    secao.appendChild(card);
    const circulo = document.createElement("div");
    circulo.className ="astro " + astro.classe;
    card.appendChild(circulo);
    const titulo = document.createElement("h3");
    titulo.textContent = astro.nome;
    card.appendChild(titulo);
    if (astro.texto !== undefined) {
    const paragrafo = document.createElement("p");
    paragrafo.textContent = astro.texto;
    card.appendChild(paragrafo);
};
    const lista = document.createElement("ul");
    const distancia = document.createElement("li");
    distancia.textContent = "Diâmetro: " + 
    astro.diametro.toLocaleString("pt-BR")
    const satelites = document.createElement("li");
    satelites.textContent ="Luas: " +  astro.luas;
    
    card.appendChild(lista);
    lista.appendChild(distancia);
    lista.appendChild(satelites);
  
}

// Fazendo a repetição 

sistemaSolar.forEach(criarCard)






