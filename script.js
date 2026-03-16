let oxigenio = Number (prompt ("Insira a quantidade de oxigenio restante (litros):"));
let pessoas = Number(prompt("Insira a quantidade de pessoas em marte:"));
const consumoDiario = 15; //litros por pessoa

let consumoBase = pessoas * consumoDiario;
let diasRestantes = oxigenio / consumoBase;

alert (`Relatório de marte: Restam ${diasRestantes.toFixed(0)} dias de oxigênio!`);

alert ("oi");