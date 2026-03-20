// calcular média e situação do aluno;

// let nota1 = 7;
// let nota2 = 6;
// let nota3 = 3;
// let nota4 = 5;


// function calcularMedia(nota1, nota2, nota3, nota4){
//     return (nota1 + nota2 + nota3 + nota4) / 4;

// }



// function verificaAprovacao(media){
//     return media >= 5 ? "Aprovado" : "Reprovado";

// }

// let media = calcularMedia(nota1, nota2, nota3, nota4);
// let situacao = verificaAprovacao(media);

// console.log(`Média do Aluno: ${media}`);
// console.log(`Situação: ${situacao}`);

// ---------------------------------------------

// desafios

// Crie uma função que calcule o índice de massa corporal (IMC) de uma pessoa, 
// a partir de sua altura, em metros, e peso, em quilogramas, que serão recebidos como parâmetro.

// let peso = 87.05;
// let altura = 1.77;

// function calculaIMC(peso, altura){

//     return (peso / (altura * altura)).toFixed(2);

// }

// function classificacaoIMC(calculo){

//     let classificacao = "";

//     if(calculo < "18.5"){
//         classificacao = "Baixo peso";
//     }
//     else if(calculo >= "18.5" && calculo <= "24.99"){
//         classificacao =  "Normal";
//     }

//     else if(calculo >= "25" && calculo <= "29.99"){
//         classificacao = "Sobrepeso";
//     }
//     else{
//         classificacao = "Obesidade";
//     }

//     return classificacao;

// }

// let calculo = calculaIMC(peso, altura);
// let statusIMC = classificacaoIMC(calculo);

// console.log(`IMC: ${calculo}`);
// console.log(`Classificação: ${statusIMC}`);

// ----------------------------------------------


// Crie uma função que calcule o valor do fatorial de um número passado como parâmetro.

// let numero = 6;

// function calculaFatorial(numero){

//     let resultado = 1;

//     for(let i = numero; i > 1; i--){
//         resultado *= i

//         console.log(resultado);
//     }
// }

// calculaFatorial(numero);

// Crie uma função que converte um valor em dólar, passado como parâmetro, 
// e retorna o valor equivalente em reais. Para isso, considere a cotação do dólar igual a R$4,80.

// let valorDolar = 3;

// function converteDolar(valorDolar){
//     const cotacaoDolar = 4.80;
//     let resultado = (valorDolar * cotacaoDolar).toFixed(2);

//     console.log(`Valor em Dólar: $${valorDolar}`);
//     console.log(`Valor em Reais: R$${resultado}`);
// }

// converteDolar(valorDolar);

// Crie uma função que mostre na tela a área e o perímetro de uma sala retangular, 
// utilizando altura e largura que serão dadas como parâmetro.

// let altura = 5;
// let largura = 12;

// function calculaAreaPerimetro(altura, largura){

//     let area = altura * largura;
//     let perimetro = 2 * (altura + largura);

//     console.log(`Área da sala: ${area} m² e Perímetro da sala: ${perimetro} m`);

// }

// calculaAreaPerimetro(altura, largura);

// Crie uma função que mostre na tela a área e o perímetro de uma sala circular, 
// utilizando seu raio que será fornecido como parâmetro. Considere Pi = 3,14.

// let raio = 10;
// let pi = 3.14;

// function calculaAreaPerimetroCirculo(raio, pi){

//     let area = pi * (raio * raio);
//     let perimetro = 2 * pi * raio;

//     console.log(`Área do círculo: ${area.toFixed(2)} m² e Perímetro do círculo: ${perimetro.toFixed(2)} m`);

// }

// calculaAreaPerimetroCirculo(raio, pi);

// Crie uma função que mostre na tela a tabuada de um número dado como parâmetro.

// let numero = 3;

// function tabuada(numero){

//     console.log(`Tabuada do ${numero}:`);
//     for(let i = 1; i <= 10; i++){
//         console.log(`${numero} x ${i} = ${numero * i}`);
//     }
// }

// tabuada(numero);

// Crie uma lista vazia, com o nome listaGenerica

// let listaGenerica = [];

// Crie uma lista de linguagens de programação chamada linguagensDeProgramacao 
// com os seguintes elementos: 'JavaScript','C','C++', 'Kotlin' e 'Python'.

// let linguagensDeProgramacao = ['JavaScript','C','C++', 'Kotlin', 'Python'];

// Adicione à lista linguagensDeProgramacao os seguintes elementos: 'Java', 'Ruby' e 'GoLang'.

// linguagensDeProgramacao.push('Java', 'Ruby', 'GoLang');


// Crie uma lista com 3 nomes e exiba no console apenas o primeiro elemento.

// let nomes = ['Thais', 'Luis', 'Tiago'];

// console.log(nomes[0]);

// Crie uma lista com 3 nomes e exiba no console apenas o segundo elemento.

// let nomes = ['Thais', 'Luis', 'Tiago'];

// console.log(nomes[1]);

// Crie uma lista com 3 nomes e exiba no console apenas o ultimo elemento.

// let nomes = ['Thais', 'Luis', 'Tiago'];

// console.log(nomes[2]);




