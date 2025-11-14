// const personas = [];

// function agregar(nombre, edad) {
//   const id = personas.length + 1;
//   personas.push({ id, nombre, edad });
// }

// agregar("Juan", 25);
// agregar("Ana", 30);

// personas[0].nombre = "Pepito";

// console.table(personas);
// personas[0].edad = 50;

// console.table(personas);

// for (let i = 0; i < personas.length; i++) {
//   console.log(personas[i].nombre);
//   console.log(personas[i].edad);
//   console.log(personas[i].id);
// }

const mostrarInformacion = (usuario, edad) =>
  `el nombre del usuario es: ${usuario}, su edad es:${edad}`;

console.log(mostrarInformacion("juan", 25));
console.log(mostrarInformacion("ana", 30));
console.log(mostrarInformacion("pedro", 35));

// const texto = require(`./module/myModule`);
// console.log(texto);

// const {miArray} = require(`./module/myModule`);
// console.log(miArray);

// const suma = require(`./module/suma`);
// console.log("la suma es: ",suma(40,85));

// Archivo: index.js
const prompt = require("prompt-async");
const operaciones = require("./module/operaciones");

async function main() {
  prompt.start();

  console.log("Elige una operación:");
  console.log("1. Suma");
  console.log("2. Resta");
  console.log("3. Multiplicación");
  console.log("4. División");

  // Solicitar operación
  const { operacion } = await prompt.get(["operacion"]);

  // Solicitar números
  const { num1, num2 } = await prompt.get(["num1", "num2"]);

  // Convertir a número
  const a = parseFloat(num1);
  const b = parseFloat(num2);
  let resultado;

  // SWITCH de operaciones
  switch (operacion) {
    case "1":
      resultado = operaciones.suma(a, b);
      break;
    case "2":
      resultado = operaciones.resta(a, b);
      break;
    case "3":
      resultado = operaciones.multiplicacion(a, b);
      break;
    case "4":
      resultado = operaciones.division(a, b);
      break;
    default:
      console.log("Opción no válida.");
      return;
  }

  console.log(`El resultado es: ${resultado}`);
}

// Ejecutar programa
main().catch((err) => console.error(err));
