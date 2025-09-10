const regresaTrue = () => {
  return true;
};

const regresaFalse = () => false;

// El operador lógico NOT (!) se utiliza para negar una expresión booleana
// Si la expresión es verdadera, devuelve false; si es falsa, devuelve true
// Esto se utiliza para invertir el valor de una expresión booleana
console.warn('Not o Negación');
console.log("Regresa True:", regresaTrue());
console.log("Regresa False:", regresaFalse());
console.log(!true);
console.log(!false);
console.log("Regresa True:", !regresaTrue());

// El operador lógico AND (&&) se utiliza para evaluar dos expresiones booleanas y devuelve true solo si ambas son verdaderas
// Si el primer operando es falso, no evalúa el segundo operando
// Esto se conoce como evaluación corta (short-circuit evaluation)
console.warn('And o Conjunción');
console.log(true && true);
console.log(true && false);
console.log(false && false);
console.log(false && true);
console.log("Regresa True:", regresaTrue() && regresaTrue());

// El operador lógico OR (||) se utiliza para evaluar dos expresiones booleanas y devuelve true si al menos una de ellas es verdadera
// Si el primer operando es verdadero, no evalúa el segundo operando
// Esto también se conoce como evaluación corta (short-circuit evaluation)
console.warn('Or o Disyunción');
console.log(true || true);  
console.log(true || false);
console.log(false || false);
console.log(false || true);

// Los operadores de comparación se utilizan para comparar dos valores y devuelven un valor booleano (true o false)
// Los operadores de comparación incluyen:
// - Igualdad (==), desigualdad (!=), estrictamente igual (===), estrictamente desigual (!==), mayor que (>), 
// menor que (<), mayor o igual que (>=), menor o igual que (<=)
console.warn('Operadores de comparación');
console.log("1 es igual a 1:", 1 == 1); // Compara valores, no tipos
console.log("1 es igual a '1':", 1 == '1'); // Compara valores, no tipos
console.log("1 es estrictamente igual a 1:", 1 === 1); // Compara valores y tipos

console.log(1 != 1); // Compara valores, no tipos
console.log(1 != '1'); // Compara valores, no tipos
console.log(1 !== 1); // Compara valores y tipos
console.log(1 !== '1'); // Compara valores y tipos
console.log(1 > 2); // Compara si 1 es mayor que 2  
console.log(1 < 2); // Compara si 1 es menor que 2
console.log(1 >= 1); // Compara si 1 es mayor o igual que 1
console.log(1 <= 1); // Compara si 1 es menor o igual que
