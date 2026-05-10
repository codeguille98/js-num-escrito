const NUMERO = document.getElementById("numero");
const RES_NUM_LETRA = document.getElementById("numLetra");


const numEscrito = [
    "cero",
    "uno",
    "dos",
    "tres",
    "cuatro",
    "cinco",
    "seis",
    "siete",
    "ocho",
    "nueve",
    "diez",

];


function transforma() {

    let numero = Number(NUMERO.value);

    if (numero >= 0 && numero <= 10) {
       RES_NUM_LETRA.innerHTML = `El numero ${numero} se escribe como "${numEscrito[numero]}"`
       
    } else{
        RES_NUM_LETRA.innerHTML = `El numero ${numero} no està entre el 0 y el 10`
        
    }

}