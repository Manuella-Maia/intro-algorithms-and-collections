# intro-algorithms-and-collections

# Processamento de Dados em JavaScript

Este repositório reúne dois exercícios focados em coleta, organização e análise de dados utilizando JavaScript no ambiente Node.js. Os scripts foram desenvolvidos com o objetivo de reforçar fundamentos de lógica, estruturas de repetição, funções e manipulação de arrays.

---

## 1. Análise de Produtos  
**Arquivo:** `produtos.js`

Este módulo simula o registro de produtos adquiridos e aplica regras de cálculo para gerar um pequeno relatório.

### Funcionalidades
- Entrada de nome, quantidade e preço unitário.
- Estruturação dos dados em uma lista de objetos.
- Cálculo de total bruto, desconto por faixa de quantidade e total final.
- Exibição consolidada das informações no console.

### Conceitos aplicados
- Funções para regras de cálculo.
- Condicionais para faixas de desconto.
- Manipulação de coleções (arrays e objetos).
- Formatação de saída no terminal.

---

## 2. Análise Populacional  
**Arquivo:** `populacao.js`

Script voltado à coleta de dados socioeconômicos e geração de indicadores estatísticos básicos.

### Funcionalidades
- Registro do salário e número de filhos de habitantes.
- Organização dos dados em uma estrutura padronizada.
- Cálculo de média salarial, média de filhos, maior salário e percentual de salários abaixo de R$150.
- Relatório final com os indicadores calculados.

### Conceitos aplicados
- Iteração e agregação de valores.
- Funções com responsabilidade única.
- Construção de métricas (médias, percentuais e valores extremos).
- Estruturação de dados em formato semelhante a JSON.

---

## Tecnologias Utilizadas
- Node.js  
- JavaScript (ES6+)  
- readline-sync  

---

## Como executar
```bash
node produtos.js
node populacao.js
