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

4) Negação lógica (!):
   !false = true

5) Operador lógico AND (&&):
   false && true = false
*/

// Exibe o resultado final no console
console.log(resultado); // false
