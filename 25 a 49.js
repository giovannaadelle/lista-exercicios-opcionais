let prompt = require("prompt-sync")();

////////////////////
// EXERCICIO 25

let matriz = []

for(i = 0; i < 15; i++) {
  matriz[i] = []

  for(j = 0; j < 20; j++ ) {
    matriz[i][j] = Math.floor(Math.random() * (10 - 0 + 1) + 0)
    valor = matriz[i][j]
  }
}
console.table(matriz)

let somaColuna = []

for(j = 0; j < 20; j++ ) {
  let soma = 0

  for(i = 0; i < 15; i++) {
    soma += matriz[i][j]

  }
  somaColuna.push(soma)

}
console.log(`Somas por coluna: `, somaColuna)

////////////////////
// EXERCICIO 26

let A = []
for(i = 0; i < 3; i++) {
  A[i] = []

  for(j = 0; j < 5; j++) {
    A[i][j] = Math.floor(Math.random() * (10 - 0 + 1) + 0)
  }
}

let B = []
for(i = 0; i < 3; i++) {
  B[i] = []

  for(j = 0; j < 5; j++) {
    B[i][j] = Math.floor(Math.random() * (10 - 0 + 1) + 0)
  }
}

let P = []
for(i = 0; i < 3; i++) {
  P[i] = []

  for(j = 0; j < 5; j++) {
    P[i][j] = A[i][j] * B[i][j]
  }
}

console.table(A)
console.table(B)
console.table(P)

////////////////////
// EXERCICIO 27

let M = [];
let A = 1;
let V = [];

for (i = 0; i < 6; i++) {
  for (j = 0; j < 6; j++) {
    M[i] = [];
    M[i][j] = Math.floor(Math.random() * 5) + 5;
    V.push(M[i][j] * A);
  }
}

console.log(V);

////////////////////
// EXERCICIO 28

let M = []
let somaAcima = 0
let somaAbaixo = 0

for (i = 1; i < 11; i++) {
    M[i] = []

    for (j = 1; j < 11; j++) {
        M[i][j] = Math.floor(Math.random() * 10) + 1

        if (i > j) {
        somaAcima += M[i][j]
        } else if (i < j) {
            somaAbaixo += M[i][j]
        }
    }
}

console.log(`Soma dos elementos acima da diagonal principal: ${somaAcima} `)
console.log(`Soma dos elementos abaixo da diagonal principal: ${somaAbaixo} `)

////////////////////
// EXERCICIO 29

let M = []
let somaLinha4 = 0
let somaColuna2 = 0
let somaDiagonal = 0
let somaMatriz = 0

for (i = 1; i < 6; i++) {
    M[i] = []

    for (j = 1; j < 6; j++) {
        M[i][j] = Math.floor(Math.random() * 10) + 1
        somaMatriz += M[i][j]

        if (i == 4) {
        somaLinha4 += M[i][j]
        }

        if (j == 2) {
            somaColuna2 += M[i][j]
        }

        if (i == j) {
            somaDiagonal += M[i][j]
        }
    }

}

console.table(M)
console.log(somaLinha4)
console.log(somaColuna2)
console.log(somaDiagonal)
console.log(somaMatriz)

////////////////////
// EXERCICIO 30

let M = [[1, 2, 3, 4, 5],
        [1, 2, 3, 4, 5],
        [1, 2, 3, 4, 5],
        [1, 2, 3, 4, 5],
        [1, 2, 3, 4, 5]]

let numeroLinhas = M.length
let numeroColunas = M[0].length
let SL = []
let SC = []

// Percorre linha a linha
for (i = 0; i < numeroLinhas; i++) {
    let soma = 0

    for (j = 0; j < numeroLinhas; j++) {
        soma += M[i][j]
}
    SL.push(soma)
}

// Percorre coluna a coluna
for (j = 0; j < numeroColunas; j++) {
    let soma = 0

    for (i = 0; i < numeroColunas; i++) {
        soma += M[i][j]
}
    SC.push(soma)
}

console.table(M)
console.log(SL)
console.log(SC)

////////////////////
// EXERCICIO 31

let A = 5
let V = []
let X = []
contador = 0

for (i = 0; i < 30; i++) {
    V[i] = []
    let arrTemp = []

    for (j = 0; j < 30; j++) {
        V[i][j] = Math.floor(Math.random() * 10) + 1

        if ( V[i][j] === A) {
            contador++
        } else {
            arrTemp.push(V[i][j])
            if (arrTemp.length === 15) {
                X.push(arrTemp)
                arrTemp = []
            }
        }

    }
}

console.table(V)
console.table(X)
console.log(contador)

////////////////////
// EXERCICIO 32

let linhas = 12;
let colunas = 13;

let M = [];
for (let i = 0; i < linhas; i++) {
  M[i] = [];
  for (let j = 0; j < colunas; j++) {
    M[i][j] = Math.floor(Math.random() * 200 - 100);
  }
}

console.table(M);

let N = [];
for (let i = 0; i < linhas; i++) {
    let maxAbs = 0;
    for (j = 0; j < colunas; j++) {
    let absVal = Math.abs(M[i][j]); //encontra o valor absoluto em módulo

    if (absVal > maxAbs) maxAbs = absVal;

    if (maxAbs === 0) {
      N[i] = M[i].slice(); //copia a linha como está
      continue; //pula pra próxima linha
    }

    N[i] = [];
    for (let j = 0; j < colunas; j++) {
      //percorre só as colunas aplicando a divisão
      N[i][j] = Math.floor(M[i][j] / maxAbs);
    }
  }
}

console.table(N);

////////////////////
// EXERCICIO 33

let M = [[10, 20, 30],
        [40, 50, 60],
        [70, 80, 90]]
let diagonalPrincipal = []
let diagonalSecundaria = 0

for (i = 0; i < 3; i++) {
    for (j = 0; j < 3; j++) {

        if (i === j) {
            diagonalPrincipal.push(M[i][j])
        }

        if (i + j === 2) {
            diagonalSecundaria += M[i][j]
        }
    }
}

let mediaDS = diagonalSecundaria / 3

for (i = 0; i < diagonalPrincipal.length; i++) {
    let resultado = Math.floor(mediaDS * diagonalPrincipal[i])
    console.log(`${mediaDS} x ${diagonalPrincipal[i]} = ${resultado}`)
}

////////////////////
// EXERCICIO 34

let M = [];
let N = [];

for (i = 0; i < 50; i++) {
  M[i] = [];

  for (j = 0; j < 50; j++) {
    M[i][j] = 2;
  }
}

console.table(M)

for (i = 0; i < 50; i++) {
    let diagonal = M[i][i]
  N.push(M[i].map((valor) => valor * diagonal));  //cria nova matriz e multriplica os valores da diagonal por cada elemento da linha
}

console.table(N);

////////////////////
// EXERCICIO 35

let valores = "1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30"
let pares = []
let impares = []

let arr = valores.split(",")

for (i = 0; i < arr.length; i++) {
    if(arr[i] % 2 == 0) {
        pares.push(arr[i])
    } else {
        impares.push(arr[i])
    }

    if (pares.length == 5) {
        console.log(pares)
        pares = []

    } else if (impares.length == 5) {
        console.log(impares)
        impares = []
    }
}

////////////////////
// EXERCICIO 36
// ordem dos acertos não importa

let gabarito = [2, 4, 8, 5, 3, 6, 2, 8, 5, 9, 1, 3, 3];

let respostas = [];
let linhas = 100;
let colunas = 13;
let contadorAcertos = 0;

for (i = 0; i < linhas; i++) {
  respostas[i] = [];
  contadorAcertos = 0;
  let gabaritoTemp = [...gabarito]

  for (j = 0; j < colunas; j++) {
    respostas[i][j] = Math.floor(Math.random() * 10) + 1;

   for (let resposta of respostas[i]) {  //for of é bom quando ordem não importa, só o valor
    let index = gabaritoTemp.indexOf(resposta)

    if (index !== -1) {
        contadorAcertos++
        gabaritoTemp[index] = null
    }

   }
  }

  console.log(`O cartão ${i} teve ${contadorAcertos} acertos`);
  if (contadorAcertos === 13) console.log("Parabéns, você ganhou!")
}

////////////////////
// EXERCICIO 37
// ordem dos acertos importa

let gabarito = [
  "A",
  "C",
  "B",
  "C",
  "B",
  "A",
  "C",
  "C",
  "A",
  "B",
  "C",
  "B",
  "A",
  "B",
  "B",
  "C",
  "A",
  "B",
  "A",
  "A"
];
let respostas = [];
let linhas = 50;
let colunas = 20;
let caracteres = "ABC";

for (let i = 0; i < linhas; i++) {
  respostas[i] = [];
  let contadorAcertos = 0;

  for (let j = 0; j < colunas; j++) {
    let indiceAleatorio = Math.floor(Math.random() * caracteres.length);
    let caractereAleatorio = caracteres.charAt(indiceAleatorio);
    respostas[i][j] = caractereAleatorio;

    if (gabarito[j] === respostas[i][j]) {
      contadorAcertos++;
    }
  }

  console.log(`O aluno id ${i} teve ${contadorAcertos} acertos`);
  contadorAcertos >= 12 ? console.log("APROVADO") : console.log("REPROVADO");
}

console.table(respostas)

////////////////////
// EXERCICIO 38

let input = prompt("Digite seis números separados por vírgulas(sem espaços): ")
let operacao = Number(prompt("Selecione a operação (1-soma, 2-produto, 3-média, 4-ordenação crescente, 5-exibir vetor): "))

let numeros = input.split(",").map(Number) //coverte de string para número

switch (operacao) {
    case 1:
        {
            let soma = numeros.reduce((acc, valor) => acc + valor, 0);
            console.log("Soma:", soma);
        }
        break;
    case 2:
        {
            let produto = numeros.reduce((acc, valor) => acc * valor, 1);
            console.log("Produto:", produto);
        }
        break;
    case 3:
        {
            let media = numeros.reduce((acc, valor) => acc + valor, 0) / numeros.length;
            console.log("Média:", media);
        }
        break;
    case 4:
        {
            let ordenacao = [...numeros].sort((a, b) => a - b);
            console.log("Ordenação crescente:", ordenacao);
        }
        break;
    case 5:
        console.log("Vetor:", numeros);
        break;
    default:
        console.log("Entrada inválidHotela. Selecione uma das opções");
}

////////////////////
// EXERCICIO 39

let A = []
let colunas = 100

for (let i = 0; i < colunas; i++) {
    A[i] = Math.floor((Math.random() * 21) -10)
}

let B = A.filter(x => x > 0)
console.log("Vetor sem filtrar: ", A)
console.log("Vetor filtrado: ", B)

////////////////////
// EXERCICIO 40

let gabarito = [22, 24, 26, 28, 30];

let respostas = [];
let linhas = 50;
let colunas = 5;
let contadorAcertos = 0;

//declarar matriz
for (let i = 0; i < linhas; i++) {
  respostas[i] = [];
  contadorAcertos = 0;

  for (let j = 0; j < colunas; j++) {
    respostas[i][j] = Math.floor(Math.random() * 11 + 20);

    let verificaNumero = respostas[i].some(
      (resposta, idHotelx) => resposta === gabarito[idHotelx]
    );
    if (verificaNumero === true) {
      contadorAcertos++;
    }
  }

  (contadorAcertos === 5) ? console.log(`Parabéns, o cartão ${i} acertou todos os cinco números!`) : console.log(`Não foi dessa vez. O cartão ${i} teve ${contadorAcertos} acertos`);
}

console.table(respostas);

////////////////////
// EXERCICIO 41

let pessoa = {
    nome: "Ana",
    idade: 35,
}

pessoa.email = "aninha@yahoo.com.br"
console.log(pessoa)

////////////////////
// EXERCICIO 42

let dados = {
    nome: "Carlos",
    idade: 42,
    profissao: "Chef de cozinha",
    pets: ["gato", "cachorro", "hamster", "tartaruga"],
    hobbies: ["correr", "futvolei", "ir ao cinema", "palavras cruzadas"],
    solteiro: true,
}

function propriedadesArray() {
    let objeto = {}

    for(let chave in dados) {
        if (Array.isArray(dados[chave])) {
            objeto[chave] = dados[chave]
        }
    }
    console.log(objeto);
}

propriedadesArray();

////////////////////
// EXERCICIO 43

let celular1 = {
    nome: "Galaxy",
    modelo: 10,
    marca: "Samsung",
    camera: "13MP",
    valor: 500,
}

let celular2 = {
    nome: "Moto G",
    modelo: 20,
    marca: "Motorola",
    camera: "15MP",
    valor: 800,
    bluetooth: true,
    memoriaRAM: "2GB",
}

let celular3 = {}

function mesclaObjetos(obj1, obj2, obj3) {
    Object.assign(obj3, obj1, obj2) //Object.assign(objetoAlvo, objetoFonte1, objetoFonte2, ...);
    console.log(obj3)               // propriedades repetidHotelas do ultimo obj sobrescrevem as dos outros
}

mesclaObjetos(celular1, celular2, celular3)

////////////////////
// EXERCICIO 44

let dados = {
  nome: "Julia",
  idade: 60,
  profissao: "Arquiteta",
  pets: ["gato", "cachorro", "calopsita"],
  hobbies: ["ler", "volei", "cantar", "jogar online"],
  solteiro: true,
  endereco: "Rua das Flores, 765 - Sorocaba",
};

function contaStrings(obj) {
  let contador = 0;

  for (let chave in obj) {
    if (typeof obj[chave] === "string") {
      contador++;
    }
  }
  console.log(`O objeto tem ${contador} strings`);
}

contaStrings(dados);

////////////////////
// EXERCICIO 45

let strings = [
  "óculos",
  "grampeador",
  "bola",
  "lâmpada",
  "lápis",
  "óculos",
  "bola",
  "lápis",
  "óculos",
  "bola",
  "lâmpada",
  "lápis",
];
let objeto = {};

for (let palavra of strings) {
  if (palavra in objeto) {
    objeto[palavra]++;
  } else {
    objeto[palavra] = 1;
  }
}
console.log(objeto);

////////////////////
// EXERCICIO 46

let vendas = [
{vendedor: "Jorge", valor: 500},
{vendedor: "Ana", valor: 300},
{vendedor: "Beatriz", valor: 800},
{vendedor: "Jorge", valor: 200},
{vendedor: "Beatriz", valor: 400},
{vendedor: "Ana", valor: 550},
{vendedor: "Jorge", valor: 100},
]

function vendasPorVendedor(){
let resultado = {}

vendas.forEach(function(venda) {
    if(resultado[venda.vendedor]) {
        resultado[venda.vendedor] += venda.valor
    } else {
        resultado[venda.vendedor] = venda.valor
    }
})
    return resultado
}

console.log(vendasPorVendedor())

////////////////////
// EXERCICIO 47

   let entrada = prompt('Digite um objeto JSON (exemplo: {"a":10,"b":20}): ')

   let objeto
   try {
    objeto = JSON.parse(entrada)
   } catch (e) {
    console.log("Entrada inválida! Digite um objeto JSON válido")
   }

    function DividHotelir(x){
        return x / 2
    }

    function MudarObjeto(entrada,funçaoTransformar){
        let objetoNovo = {};
        for (let x in entrada){
            let valorInicial = entrada[x];
            let valorTransformado = funçaoTransformar(valorInicial)
            objetoNovo[x] = valorTransformado
        }
        return objetoNovo
    }
    console.table(MudarObjeto(objeto, DividHotelir))

////////////////////
// EXERCICIO 48

let inventarioLojaA = JSON.parse(prompt('Digite um objeto JSON com nome do produto e quantidHotelade no estoque: '))
let inventarioLojaB = JSON.parse(prompt('Digite um objeto JSON com nome do produto e quantidHotelade no estoque: '))

function juntarInventarios(inventarioA, inventarioB) {
    let inventarioTotal = {...inventarioA}

    for (let produto in inventarioB) {
        if (inventarioTotal[produto]) {
            inventarioTotal[produto] += inventarioB[produto]
        } else {
            inventarioTotal[produto] = inventarioB[produto]
        }

    }

    return inventarioTotal
}

console.log(juntarInventarios(inventarioLojaA,inventarioLojaB))

////////////////////
// EXERCICIO 49

let transacoes = [
{id: 1, valor: 10, data:"12/09/2025", categoria: "padaria"},
{id: 2, valor: 150, data:"13/09/2025", categoria: "mercado"},
{id: 3, valor: 100, data:"14/09/2025", categoria: "combustivel"},
{id: 4, valor: 25, data:"14/09/2025", categoria: "padaria"},
{id: 5, valor: 50, data:"15/09/2025", categoria: "mercado"},
]

function transacoesPorCategoria(arr) {
    let resultado = {}

    for (let x of arr) { //x é o objeto transação atual
        if(resultado[x.categoria]) { //verifica se a categoria já existe no resultado
            resultado[x.categoria].subtotal += x.valor //soma o valor da transação ao subtotal existente da categoria
            resultado[x.categoria].transacoes.push(x.id) //adiciona o id da transação ao array de transações da categoria
        } else { //se a categoria não existe
            resultado[x.categoria] = { transacoes: [], subtotal: 0}
            resultado[x.categoria].subtotal +=x.valor
            resultado[x.categoria].transacoes.push(x.id)
        }
    }

        return resultado
    }
console.log(transacoesPorCategoria(transacoes))