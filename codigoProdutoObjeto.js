import { question, questionFloat, questionInt } from "readline-sync";

const listaDeProdutos = []

for(let i = 0; i < 3; i++){
    let idDoProduto = i+1
    const nomeDoProduto = question(`\nDigite o nome do ${i+1} produto adquirido : `)
    const quantidadeAdquirida = questionInt(`Digite a quantidade de(o) ${nomeDoProduto} adquirida : `)
    const precoUnitario = questionFloat(`Digite o valor unitario de(o) ${nomeDoProduto} adquirido : `)

    listaDeProdutos.push({
        idProduto : idDoProduto,
        nomeProduto : nomeDoProduto, 
        quantidadeProduto : quantidadeAdquirida, 
        precoIndividual : precoUnitario
    })


}

// console.log(listaDeProdutos)

function calcularTotalSemDesconto(quantidadeComprada,precoUni){
    return quantidadeComprada*precoUni
}

function calcularQuantidadeTotal(quantidadeProduto,totalSemDesconto){
    if(quantidadeProduto <= 5){
        return totalSemDesconto*0.02
    }
    else if(quantidadeProduto > 5 && quantidadeProduto <=10){
        return totalSemDesconto*0.03
    }
    else{
        return totalSemDesconto*0.05
    }
}

console.log("\n--- Detalhes e Cálculos dos Produtos ---");

for(const produto of listaDeProdutos){// produto é uma variável temporária que receberá o valor de cada item na coleção a cada iteração.
    // listaDeProdutos é a lista/coleção/arry que esta sendo percorrido 

    const quantidade = produto.quantidadeProduto
    const preco = produto.precoIndividual

    const totalSemDesconto = calcularTotalSemDesconto(quantidade,preco)
    const valorDoDesconto = calcularQuantidadeTotal(quantidade,totalSemDesconto)
    const totalFinal = totalSemDesconto - valorDoDesconto


    console.log(`\nProduto ID: ${produto.idProduto} - ${produto.nomeProduto}`);
    console.log(` -> Total Bruto: R$ ${totalSemDesconto.toFixed(2)}`);
    console.log(` -> Desconto Aplicado: R$ ${valorDoDesconto.toFixed(2)}`);
    console.log(` -> Total Final: R$ ${totalFinal.toFixed(2)}`);
}