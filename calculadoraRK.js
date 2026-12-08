let derrotas = 200
let vitorias = 1000

let saldoRank = subtrair(vitorias, derrotas)
let saldoVitorias = saldoRank
let nível = saldoRank


switch(true){
    case saldoRank <10:
    nível = "ferro"
    console.log("O Herói tem saldo de " + saldoVitorias + " está no nível " + nível)
    

    case saldoRank >10 && saldoRank<=20:
    nível = "bronze"
    console.log("O Herói tem saldo de" + saldoVitorias + " está no nível " + nível )
    break

    case saldoRank >20 && saldoRank<=50:
    nível = "Prata"
    console.log("O Herói tem saldo de " + saldoVitorias + " está no nível " + nível )
    break

    case saldoRank >50 && saldoRank<=80:
    nível = "Ouro"
    console.log("O Herói tem saldo de " + saldoVitorias + " está no nível " + nível )
    break

    case saldoRank >80 && saldoRank<=90:
    nível = "Diamante"
    console.log("O Herói tem saldo de " + saldoVitorias + " está no nível " + nível )
    break

    case saldoRank >90 && saldoRank<=100:
    nível = "Lendário"
    console.log("O Herói tem saldo de " + saldoVitorias + " está no nível " + nível )
    break

    case  saldoRank>=101:
    nível = "Imortal"
    console.log("O Herói tem saldo de " + saldoVitorias + " está no nível " + nível )
    break

}


function subtrair(numA, numB){
    let subtracao = numA - numB
    return subtracao
}
