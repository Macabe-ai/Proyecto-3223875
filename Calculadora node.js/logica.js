let operacion = "";

function actualizarDisplay() {
  document.getElementById("display").value = operacion;
}


function agregarNumero(numero) {
  operacion += numero;
  actualizarDisplay();
}

function agregarOperador(op) {
  if (operacion === "") return; 
  const ultimo = operacion.slice(-1);
  if ("+-*/".includes(ultimo)) return; 
  operacion += op;
  actualizarDisplay();
}

function calcular() {
  try {
    const resultado = eval(operacion);
    operacion = resultado.toString();
    actualizarDisplay();
  } catch (error) {
    operacion = "Error";
    actualizarDisplay();
  }
}

function borrar() {
  operacion = "";
  actualizarDisplay();
}
