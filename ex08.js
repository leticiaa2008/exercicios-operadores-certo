// Questão 8 – Precedência de Operadores

// Declaração da variável com a expressão completa
let resultado = 10 + 5 * 2 > 20 && !false;

/*
Ordem de execução da expressão:

1) Multiplicação (*):
   5 * 2 = 10

2) Soma (+):
   10 + 10 = 20

3) Comparação (>):
   20 > 20 = false
*/
//Deu falso pois 20 é igual a 20 e não maior.
// Exibe o resultado final no console
console.log(resultado); // false
