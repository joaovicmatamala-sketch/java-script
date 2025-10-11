/*trabalhando com metodos de console

import readline from 'readline';

const rl = readline.createInterface({
    input: process.stdin, 
    output: process.stdout
})

rl.question('qual é seu nome?', (nome) =>  {
    console.log(`olá, ${nome}`)

    rl.close()
})
*/

/*usando o let -> respeita o escopo no bloco 
if (true){
    let nome = "joao"
    console.log(nome)
}
console.log(nome)*/

/*usando var -> não respeita o escopo do bloco 
if (true){
var nome = "java script"
console.log(nome)
}
console.log(nome)*/

/*exemplo 3 -> dentro de um for 
for (let i = 0; i < 3; i++){
    console.log("dentro do for:", i)
}
console.log("fora do for:" , i)*/

/*if else 
let idade = 10
if (idade < 12) {
    console.log("criança")
} else if (idade < 18 ) {
    console.log("adolescente")
} else {
    console.log("adulto")
}*/
 
/*let a = 5
let b = 5
let resultado = (a+b)/2
console.log(resultado)*/
/*let p1 = 5
let p2 = 5
let p3 = 5
let p4 = 5

let media = (p1+p2+p3+p4)/4

if (media <6) {
    console.log("reprovado")
} else {
   console.log("aprovado") 
}

let totaldeaulas = 100 
let faltas = 10
let percentualdefaltas = (totaldeaulas/faltas) *100
if (percentualdefaltas >= 100) {
    console.log("reprovado por falta")
} else {
    console.log("aprovado")
}*/

/*definindo as infotmaçoes do sistema*/
/*let idcorreto = "usuario123"
let senhacorreta = "123"
/*deafinindo as informarçoes inseridas pelo usuario*/
/*let idinserido = ("usuario123")
let senhainserida = ("123")
/*verificação do login*/
/*if (idinserido == idcorreto && senhainserida == senhacorreta) {
    console.log("login realizado com sucesso")
} else {
    console.log("login ou senha incorreta")
}*/

/*switch: case  */
/*let codigo = 105;

switch (codigo) {
    case 980: console.log("kindle")
        
        break;
case 332: console.log("BYD Dolphin Mini")
case 105: console.log("aspirador robo")
    default: console.log("item nao encontrado :(")
        break;
}*/

/*let numero1 = 60
let numero2 = 30
let operacao  = "subtração"


switch (operacao) {
    case "adição": console.log("resultado: ",numero1+numero2)
        
        break;
case "subtração": console.log("resultado: ",numero1-numero2)
case "divisão": console.log("resultado: ",numero1/numero2)
    default: console.log ("operação invalida")
        break;
}*/

/*for-repetição
for (let i = 0; i <=10; i++){
    console.log("contador: ", i)
}
    
    /*exercicio 1 
for (let i = 10; i >=0; i--){
    console.log("contador: ", i)
}*/
    /*exercicio 2 
    for (let i = 2; i <=20; i+=2){
        console.log("contador: ", i)
    }*/

/*exercicio 3 

for (let i = 1; i <=20; i+=2){
    console.log("contador: ", i)
}





