let semana = 1
const totalSemanas = 4
let propuestasAtendidas = 0

console.log("Seguimiento semanal de propuestas comunitarias")
while (semana <= totalSemanas) {
  propuestasAtendidas = propuestasAtendidas + 3
  console.log("Semana", semana, "- Propuestas atendidas acumuladas:", propuestasAtendidas)
  semana = semana + 1
}
console.log("Seguimiento finalizado. Total de propuestas atendidas:", propuestasAtendidas)