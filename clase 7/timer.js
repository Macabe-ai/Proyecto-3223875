setImmediate (() => {
    console.log("este mensaje se ejecuta de inmediato, despues de terminar el ciclo de ejecucion actual")
})

console.log("este mensaje se encuentra primero")

let contador = 0;
const intervalo = setInterval(() => {
  console.log(`Repeticion numero: ${++contador}`);
  if (contador === 5) {
    clearInterval(intervalo);
  }
}, 3000);

