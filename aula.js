
// 1) Faça um algorítimo que dado as 3 notas tiradas por um aluno em um semestre da faculdade calcule e imprima a sua média e a sua classificação conforme a tabela abaixo.

// Média = (nota 1 + nota 2 + nota 3) / 3;

// Classificação:
// - Média menor que 5, reprovação;
// - Média entre 5 e 7, recuperação;
// - Média acima de 7, passou de semestre;


const prompt = require("prompt-sync")();

let nota1 = Number(prompt("Qual a nota do primeiro trimestre do aluno?"));
let nota2 = Number(prompt("Qual a nota do segundo trimestre do aluno?"));
let nota3 = Number(prompt("Qual a nota do terceiro trimestre do aluno?"));

let notaFinal = nota1 + nota2 + nota3 / 3;

if(notaFinal < 5){
    console.log("O aluno está reprovado");
}
else if(notaFinal == 6){
    console.log("O aluno está em recuperação");
}
else {
    console.log("O aluno está aprovado");
}

//------------------------------------------------------------------//

//  2) O IMC – Indice de Massa Corporal é um critério da Organização Mundial de Saúde para dar uma indicação sobre a condição de peso de uma pessoa adulta.

//     Formula do IMC:
//     IMC = peso / (altura * altura)

//     Elabore um algoritmo que dado o peso e a altura de um adulto mostre sua condição de acordo com a tabela abaixo.

//     IMC em adultos Condição:
//     - Abaixo de 18.5 Abaixo do peso;
//     - Entre 18.5 e 25 Peso normal;
//     - Entre 25 e 30 Acima do peso;
//     - Entre 30 e 40 Obeso;
//     - Acima de 40 Obsesidade Grave;


const prompt = require("prompt-sync")();

let altura = Number(prompt("Qual sua altura?"));
let peso = Number(prompt("Qual seu peso?"));

let A1 = altura * altura;
let IMC = peso / A1;

if(IMC < 18.5){
    console.log("Está abaixo do peso");
}
else if(IMC >= 18.5){
    console.log("Seu peso é normal");
}
else if(IMC >= 25){
    console.log("Você está obeso");
}
else if(IMC >= 40){
    console.log("Obesidade grave");
}

//------------------------------------------------------------------//

//     3) Elabore um algoritmo que calcule o que deve ser pago por um produto, considerando o preço normal de etiqueta e a escolha da condição de pagamento.
//     Utilize os códigos da tabela a seguir para ler qual a condição de pagamento escolhida e efetuar o cálculo adequado.

//     Código Condição de pagamento:
//     - À vista Débito, recebe 10% de desconto;
//     - À vista no Dinheiro ou PIX, recebe 15% de desconto;
//     - Em duas vezes, preço normal de etiqueta sem juros;
//     - Acima de duas vezes, preço normal de etiqueta mais juros de 10%;


const prompt = require("prompt-sync")();

let preco = Number(prompt("Qual o valor do produto?"));
let pagamento = prompt("Qual a forma de pagamento?");

if (pagamento == "debito"){

    let desconto1 = preco * 0.10;
    let precoFinal1 = desconto1 - preco;
console.log("Você terá 10% de desconto, valor final de " + {precoFinal1});
}

else if (pagamento == "pix" || "dinheiro"){
    let desconto2 = preco * 0.15;
    let precoFinal2 = desconto2 - preco;
    console.log("Você terá 15% de desconto, o valor final será de " + {precoFinal2})
}

else if(pagamento == "duas vezes" || "2x"){
    console.log("OK mas você não terá desconto");
}

else{

    let precoFinal3 = preco * 1.1;
    console.log("Você está fazendo varias vezes, então juros de 10% e ficara o valor de " + {precoFinal3});
}