# ⚔️ Calculadora de Rank do Herói

Projeto simples em **JavaScript (Node.js)** que calcula o rank de um herói a partir da quantidade de **vitórias** e **derrotas**.

O saldo de vitórias é obtido subtraindo as derrotas das vitórias, e esse saldo define em qual nível o herói está.

## 📖 Como funciona

1. Define-se a quantidade de vitórias e de derrotas do herói.
2. A função `subtrair()` calcula o saldo: `vitórias - derrotas`.
3. O saldo é usado como `saldoRank`.
4. Um `switch(true)` compara o `saldoRank` com as faixas de cada nível.
5. O resultado é exibido no console.

## 🏅 Níveis

| Saldo de vitórias | Nível    |
| ----------------- | -------- |
| Menos de 10       | Ferro    |
| 11 a 20           | Bronze   |
| 21 a 50           | Prata    |
| 51 a 80           | Ouro     |
| 81 a 90           | Diamante |
| 91 a 100          | Lendário |
| 101 ou mais       | Imortal  |

## 🧮 Exemplo

Com os valores do código:

```js
let derrotas = 3
let vitorias = 50
```

O saldo é `50 - 3 = 47`, então o herói fica no nível **Prata**.

Saída no console:

```
O Herói tem saldo de 47 está no nível Prata
```

## 🧩 Estrutura do código

- **`subtrair(numA, numB)`**: função que recebe dois números e retorna a subtração entre eles. É usada para calcular o saldo de vitórias.
- **`vitorias` e `derrotas`**: variáveis com os resultados do herói.
- **`saldoRank`**: resultado de `subtrair(vitorias, derrotas)`, usado para definir o nível.
- **`nível`**: variável que recebe o nome do rank depois do `switch`.
- **`switch(true)`**: estrutura que testa cada faixa de saldo e escolhe o nível correspondente.

## ▶️ Como executar

Pré-requisito: ter o [Node.js](https://nodejs.org/) instalado.

```bash
# clone o repositório
git clone <url-do-repositorio>

# entre na pasta do projeto
cd <nome-da-pasta>

# execute o arquivo
node nome-do-arquivo.js
```

## ✏️ Personalizando

Para testar outros ranks, basta alterar os valores no início do código:

```js
let derrotas = 10
let vitorias = 120
```

Nesse caso o saldo seria `110`, e o herói seria **Imortal**.

## 🛠️ Tecnologias

- JavaScript
- Node.js

## 🎯 Objetivo

Projeto de estudo para praticar:

- funções com parâmetros e retorno
- variáveis e operações matemáticas
- estrutura condicional `switch`
- saída de dados no console com `console.log`