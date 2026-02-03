// Declaração das variáveis
let x = 5;
let y = 10;

// Cálculo da expressão
let z = (x++ * --y) / 2 + (y % 3);

/*
Passo a passo da execução:

1) x++ (pós-incremento)
   - O valor usado na expressão é 5
   - Depois disso, x passa a valer 6

2) --y (pré-decremento)
   - y é decrementado antes de ser usado
   - y passa de 10 para 9

3) Multiplicação:
   5 * 9 = 45

4) Divisão:
   45 / 2 = 22.5

5) Operador módulo:
   y % 3
   9 % 3 = 0

6) Soma final:
   22.5 + 0 = 22.5
*/

// Exibindo os valores finais
console.log("Valor final de x:", x); // 6
console.log("Valor final de y:", y); // 9
console.log("Valor final de z:", z); // 22.5
