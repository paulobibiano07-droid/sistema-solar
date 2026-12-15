let nome = "Paulo";
let idade = 19;
let estudando = true;

console.log(typeof nome);
console.log(typeof idade);
console.log(typeof estudando);

// 


const total = idade + 10;

const total2 = total % 2;

console.log(total)
console.log(total2)

// 

if (idade <= 20 && estudando===false){
    console.log("Hello World");
}

// 

if (estudando === true || nome === "Platão"){
    console.log(`Hello ${nome}, você está na ${estudando}`)
};

// 

let number = 0.1;
let number2 = 0.2;

const full = 0.1 + 0.2;

// if (full > 1){
//     alert(0);
// } else if (full < 1){
//     alert(1);
// }
// else{alert("null"

// switch

switch (full){
    case 0.1: {console.log("1")};break;
    case 0.2: {console.log("0")};break;
    case 0.3: {console.log("2")};break;
    default: {console.log("null")};
    }



