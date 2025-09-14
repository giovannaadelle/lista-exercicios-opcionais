let prompt = require("prompt-sync")();

////////////////////
// EXERCICIO 1

let cigarrosPorDia = Number(prompt('Quantos cigarros fuma por dia? '))
let anos = Number(prompt('Há quantos anos fuma? '))

let cigarrosNaVia = (cigarrosPorDia * 365) * anos
let tempoPerdido = cigarrosNaVia * 10
let tempoEmDias = Math.floor(tempoPerdido / 1440)

console.log(`Você já perdeu ${tempoEmDias} dias de via`)

////////////////////
// EXERCICIO 2

let velocidade = Number(prompt('Insira a velocidade do carro: '))

if (velocidade > 80) {
    let kmExcedido = velocidade - 80
    let valorMulta = kmExcedido * 5
    console.log('Você foi multado por excesso de velocidade. O valor da multa é R$', valorMulta)
} else {
    console.log('Velocidade dentro do limite')
}

////////////////////
// EXERCICIO 3

let distancia = Number(prompt('Quantos km tem a viagem? '))

if (distancia <= 200) {
    let preco1 = distancia * 0.5
    console.log(`Sua viagem custa R$ ${preco1}`)
} else {
    let preco2 = distancia * 0.45
    console.log(`Sua viagem custa R$ ${preco2}`)
}

////////////////////
// EXERCICIO 4

let A = Number(prompt('Insira o tamanho da primera reta: '))
let B = Number(prompt('Insira o tamanho da segunda reta: '))
let C = Number(prompt('Insira o tamanho da terceira reta: '))

if ((A < B + C) && (B < A + C) && (C < A + B)) {
    console.log('É possível formar um triângulo com essas retas')
} else {
    console.log('Não é possível formar um triângulo com essas retas')
}

////////////////////
// EXERCICIO 5

let jogada = String(prompt('Insira sua jogada: '))

let opcoes = ['Pedra', 'Papel', 'Tesoura']
let sorteio = opcoes[Math.floor(Math.random() * opcoes.length)]

if ((jogada == 'Pedra') || (jogada == 'Papel') || (jogada == 'Tesoura')) {
    console.log(sorteio)
} else {
    console.log('Jogada inválida')
}

////////////////////
// EXERCICIO 6

let palpite = Number(prompt('Adivinhe o número: '))

let sorteio = Math.floor(Math.random() * (5 - 1 + 1) + 1)

if (palpite === sorteio) {
   console.log(`Você acertou! O número é ${palpite}`)
} else if (palpite > sorteio) {
   console.log('Mais baixo')
} else {
   console.log('Mais alto')
}

////////////////////
// EXERCICIO 7

let carro = String(prompt('Escolha o carro (popular ou luxo): '))
let quilometragem = Number(prompt('Insira a quilometragem da viagem: '))
let valorPopular = 0
let valorLuxo = 0

if (carro == 'popular') {
        if (quilometragem < 100) {
    valorPopular = 90 + (quilometragem * 0.20)
    } else {
    valorPopular = 90 + (quilometragem * 0.10)
    } console.log(`O valor do aluguel será ${valorPopular}`)
} else if (carro == 'luxo') {
    if (quilometragem < 200) {
        valorLuxo = 150 + (quilometragem * 0.30)
    } else {
        valorLuxo = 150 + (quilometragem * 0.25)
    } console.log(`O valor do aluguel será ${valorLuxo}`)
} else {
    console.log('Opção inválida')
}

////////////////////
// EXERCICIO 8

let horasMensais = Number(prompt('horas de ativiade físicas mensais: '))
let pontos = 0

if (horasMensais <= 10) {
    pontos = horasMensais * 2
} else if (horasMensais <= 20) {
    pontos = (10 * 2) + (horasMensais - 10) * 5
} else {
    pontos = (10 * 2) + (20 * 5) + (horasMensais - 20) * 10
}

let valorEmDinheiro = pontos * 0.05
console.log('O valor a receber é R$', valorEmDinheiro)

////////////////////
// EXERCICIO 9

let somaHomens = 0
let somaMulheres = 0
let continuar ='sim'

while (continuar == 'sim') {
    let salario = Number(prompt('Salário: '))
    let sexo = String(prompt('Sexo: ').toLowerCase().trim())

if (sexo == 'masculino') {
    somaHomens += salario

} else if (sexo == 'feminino') {
    somaMulheres += salario

} else {
    console.log('Leitura inválida')

 }

continuar = prompt('Deseja continuar? (sim/nao) ')

}

console.log(`Salário total das mulheres: ${somaMulheres}`)
console.log(`Salário total dos homens: ${somaHomens}`)

////////////////////
// EXERCICIO 10

let continuar = 'sim'
let soma = 0
let contador = 0
let contadorPares = 0
let menorNumero = null
let media = 0

while (continuar == 'sim') {
    let input = Number(prompt('Insira um número: '))

    if(input % 2 == 0) {
    contadorPares++
    }

    if (!isNaN(input)) {
        if (menorNumero === null || input < menorNumero) {
            menorNumero = input
        }
}

    continuar = prompt('Deseja continuar? (sim/nao)')
    contador++

    soma += input
    media = soma / contador
}

console.log(`Soma dos números: ${soma}`)
console.log(`Menor valor digitado: ${menorNumero}`)
console.log(`Média dos números: ${media}`)
console.log(`Quantiade de n° pares: ${contadorPares}`)

////////////////////
// EXERCICIO 11

function pa (primeiroTermo, razao) {
    let soma = 0

for (i = 1; i <= 10; i++) {
    let termo = primeiroTermo + i * razao
    console.log(termo)
    soma += termo
 }
}

console.log(pa(2, 2))

////////////////////
// EXERCICIO 12

let v1 = 0
let v2 = 1
console.log(v1)
console.log(v2)

for(i = 1; i < 8; i++) {
   let v3 = v1 + v2
   console.log(v3)
   v1 = v2
   v2 = v3
}

////////////////////
// EXERCICIO 13

let fibo = []

fibo[0] = 0
fibo[1] = 1

for(i = 2; i < 13; i++) {
   fibo[i] = fibo[i-1] + fibo[i-2]
   console.log(fibo[i])

}

console.log(fibo)

////////////////////
// EXERCICIO 14
let nomes = String(prompt('Digite 7 nomes (separe-os por vírgula): '))
let arr = nomes.split(',')

let arrInvertio = arr.reverse()
console.log(arrInvertio)

//////////////////
// EXERCICIO 15
let numeros = prompt("Digite 10 números (separe-os por vírgula): ");
let arr = numeros.split(",");
let pares = [];

for (i = 0; i < arr.length; i++) {
  if (arr[i] % 2 == 0) {
    pares.push(arr[i]);
  } else {
    console.log("Este array não possui números pares");
  }
}

console.log(pares);

////////////////////
// EXERCICIO 16

let numerosSorteados = []

for (i = 0; i <= 19; i++) {
let numerosAleatorios = Math.floor(Math.random() * (99 - 0 + 1)) + 0
if (!numerosSorteados.includes(numerosAleatorios)) //Verifica se o número sorteado ja existe no array, antes de incluí-lo
numerosSorteados.push(numerosAleatorios)
}

console.log('Sorteados: ', numerosSorteados)

let numerosOrdenados = numerosSorteados.sort((a, b) => a - b)
console.log('Ordenados: ', numerosOrdenados)

////////////////////
// EXERCICIO 17

let nomes = []
let idades = []

for (i = 0; i < 9; i++) {
   let nome = prompt('Digite o nome: ')
   let idade = Number(prompt('Digite a idade: '))

   nomes.push(nome)
   idades.push(idade)

}

for (i = 0; i < idades.length; i++) {
   if (idades[i] < 18) {
   } console.log(`${nomes[i]} tem ${idade[i]} anos: menor de idade`)
}

////////////////////
// EXERCICIO 18

function registro(nome, cargo, salario) {  //object factory
  return { nome, cargo, salario };
}

let nome = prompt('Digite o nome: ')
let cargo = prompt('Digite o cargo: ')
let salario = prompt('Digite o salário: ')

let funcionario = registro(nome, cargo, salario)

console.log('Registro de funcionário: ')
console.log(funcionario)

////////////////////
// EXERCICIO 19

let h1 = prompt("Digite o horário no formato HH:MM:SS")
let h2 = prompt("Digite o horário no formato HH:MM:SS")
let h3 = prompt("Digite o horário no formato HH:MM:SS")
let h4 = prompt("Digite o horário no formato HH:MM:SS")
let h5 = prompt("Digite o horário no formato HH:MM:SS")

let arr = [h1, h2, h3, h4, h5]
let regexHorario = /^([01]?\d|2[0-3]):[0-5]\d:[0-5]\d$/

for (let i = 0; i < arr.length; i++) {

   if (regexHorario.test(arr[i])) {
     console.log(arr[i])   // só imprima / formato válio
   } else {
      console.log("Formato inválio. Digite no formato HH:MM:SS")
   }
}

////////////////////
// EXERCICIO 20

let matricula = Number(prompt("Matrícula: "))
let nome = prompt("nome: ")
let salarioBruto = Number(prompt("Salário bruto (use ponto em vez de vírgula): "))

function calcularSalario (matricula, nome, salarioBruto) {
   let deducaoINSS = salarioBruto * (12 / 100)
   let salarioLiquido = salarioBruto - deducaoINSS

   return {
      matricula,
      nome,
      salarioBruto,
      deducaoINSS,
      salarioLiquido,
   }
}

let contracheque = calcularSalario(matricula, nomee, salarioBruto)
console.log(contracheque)

////////////////////
// EXERCICIO 21
let altura = Number(prompt('Digite a altura (em m): '))
let sexo = prompt('Digite o sexo: ')

function pesoIdeal (altura, sexo) {

  if (sexo == 'feminino') {
    return 62.1 * altura - 44.7
  } else {
    return 72.7 * altura - 58
  }
}

let resultado = pesoIdeal(altura, sexo)

console.log(`O peso ideal para uma pessoa do sexo ${sexo} com ${altura}m é ${resultado.toFixed(2)} kg`)

////////////////////
// EXERCICIO 22

function coletaDados() {
  let filhos = Number(prompt("Digite o n° de filhos: "));
  let salarios = Number(prompt("Digite o salário: "));
  let pessoas = [];

  while (salarios !== 0 || filhos !== 0) {
    pessoas.push({
      filhos: filhos,
      salario: salarios,
    });

    filhos = Number(prompt("Digite o n° de filhos: "));
    salarios = Number(prompt("Digite o salário: "));
  }

  return pessoas;
}

function calcularEstatisticas(pessoas) {
  let somaSalario = 0;
  let somaFilhos = 0;
  let contador = 0;

  for (let { filhos, salario } of pessoas) {
    somaSalario += salario;
    somaFilhos += filhos;
    console.log(somaFilhos, somaSalario);
    contador++;
  }

  let mediaSalario = somaSalario / contador;
  let mediaFilhos = somaFilhos / contador;

  let salario = pessoas.map((p) => p.salario); //retorna array só com salários
  let maiorSalario = Math.max(...salario);
  let arr = [];

  for (i = 0; i < salario.length; i++) {
    if (salario[i] <= 350) {
      arr.push(salario[i]);
    }
  }

  let percentualSalario = 0;

  if (arr.length !== 0) {
    percentualSalario = (arr.length / contador) * 100;
  }

  return {
    mediaSalario: mediaSalario,
    mediaFilhos: mediaFilhos,
    maiorSalario: maiorSalario,
    percentualSalario: percentualSalario,
  };
}

let resultado = coletaDados();
console.log(calcularEstatisticas(resultado))

let pessoas = coletaDados();
let resultado = calcularEstatisticas(pessoas);

console.log(`Média salarial: ${resultado.mediaSalario.toFixed(1)}`);
console.log(`Média de filhos: ${Math.floor(resultado.mediaFilhos)}`);
console.log(`Maior salário: ${resultado.maiorSalario.toFixed(1)}`);
console.log(
  `Percentual salários <= 350: ${resultado.percentualSalario.toFixed(1)}`
);

////////////////////
// EXERCICIO 23
let MI = [];

for (i = 0; i < 7; i++) {
  MI[i] = [];

  for (j = 0; j < 7; j++) {
    if (i == j) {
      MI[i][j] = 1
    } else {
      MI[i][j] = 0;
    }
  }
}

console.table(MI)

// Imprimir matriz
for (i = 0; i < 7; i++) {
  console.table(MI[i].join(' '));
}

////////////////////
// EXERCICIO 24

let M = []
let C = []

for(i = 0; i < 6; i++) {
  M[i] = []
  let negativos = 0

  for(j = 0; j < 8; j++) {
    let valor = Number(prompt(`Digite um número para a posição [${i}][${j}]: `))
    M[i][j] = valor

    if(valor < 0) {
     negativos++

    }
  }

  C[i] = negativos
}

console.table(M)
console.log("N° de números negativos por linha", C)
