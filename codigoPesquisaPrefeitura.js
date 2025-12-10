import { question,questionFloat,questionInt } from "readline-sync";

const arquivoPopulacional = []
const coletaHabitantes = []

const cidadePesquisada = question(`Digite a cidade que sera feita a coleta de dados : `)
const quantidadeDeHabitantes = questionInt(`Digite a quantidade total de habitantres : `)

for(let i = 0; i < quantidadeDeHabitantes; i++){
    const idPessoa = i+1
    const salarioDoHabitante = questionFloat(`Digite o salario do ${i+1} habitante : `)
    const numeroDeFilhos = questionInt(`Digite o numero de filhos que o ${i+1} habitante possui : `)

    coletaHabitantes.push({
        idHabitante : idPessoa,
        salario : salarioDoHabitante,
        filhos : numeroDeFilhos
    })

}

arquivoPopulacional.push({
    nomeCidade : cidadePesquisada,
    quantidadeHabtacional : quantidadeDeHabitantes,
    coletaPopulacional : coletaHabitantes
})

const salarioCalculado = calcularSalarioTotal(arquivoPopulacional[0].coletaPopulacional)
const mediaSalarial = calcularMediaSalarial(quantidadeDeHabitantes,salarioCalculado)

const totalNumeroDeFilhos = calcularQuantidadeFilhos(arquivoPopulacional[0].coletaPopulacional)
const mediaFilhos = calcularMediaFilhos(totalNumeroDeFilhos,quantidadeDeHabitantes)

const maiorSalario = analizarMaiorSalario(arquivoPopulacional[0].coletaPopulacional)

const percentualInferior = analizarPersentualInferior(arquivoPopulacional[0].coletaPopulacional,quantidadeDeHabitantes)

function calcularSalarioTotal(arrayDeHabitantes){

    let soma = 0

    for(let valorSalario of arrayDeHabitantes){

        soma += valorSalario.salario;

    }

    return soma

}

function calcularQuantidadeFilhos(arrayDeHabitantes){

    let somaFilhos = 0

    for(let quantidadeFilhos of arrayDeHabitantes){

        somaFilhos += quantidadeFilhos.filhos;

    }

    return somaFilhos

}

function analizarMaiorSalario(arrayDeHabitantes){

    let maiorSalario = 0

    for(const pessoa of arrayDeHabitantes){

        if(pessoa.salario > maiorSalario){

            maiorSalario = pessoa.salario
        }
    }

    return maiorSalario

}

function analizarPersentualInferior(arrayDeHabitantes,totalDeHabitantes){

    let contadorPessoasInferiores = 0

    for(const pessoa of arrayDeHabitantes){

        if(pessoa.salario < 150){
            contadorPessoasInferiores += 1 
        }

    }

    return (contadorPessoasInferiores/totalDeHabitantes)*100

}

function calcularMediaFilhos(totalFilhos,TotalHabitantes){
    return totalFilhos/TotalHabitantes
}

function calcularMediaSalarial(totalHabitantes,salarioTotal){
    return salarioTotal/totalHabitantes
}

// console.log(arquivoPopulacional)

console.log(`---- ANALIZE POPULACIONAL DA PREFEITURA ----\n`)

console.log(`Pesquisa realizada na cidade : ${cidadePesquisada}\n`)

console.log(`Media de salario da populacao : ${mediaSalarial}`)
console.log(`Media do numero de filhos : ${mediaFilhos}`)
console.log(` Maior salario dos habitantes : ${maiorSalario}`)
console.log(`Percentual de pessoas com salario menor que R$ 150,00 : ${percentualInferior}`)
