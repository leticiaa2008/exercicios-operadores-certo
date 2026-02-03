// 0 || "Hello"
// O operador OR (||) retorna o primeiro valor "truthy"
// 0 é falsy, então ele ignora e retorna "Hello"
console.log(0 || "Hello"); // "Hello"


// "" && "World"
// O operador AND (&&) retorna o primeiro valor "falsy"
// "" (string vazia) é falsy, então ela é retornada
console.log("" && "World"); // ""


// null ?? "Default Value"
// O operador de coalescência nula (??) só verifica null ou undefined
// null é nulo, então retorna o valor da direita
console.log(null ?? "Default Value"); // "Default Value"


// undefined ?? 42
// undefined também é considerado nulo pelo operador ??
// Então retorna o valor da direita
console.log(undefined ?? 42); // 42
