let numeroSecreto = 0;
// console.log(numeroSecreto)
let intentos = 0;
let listaNumerosSorteados = [];
let numeroMaximo = 10;
let limitadorJuego = 3;
// Función para generar el número aleatorio
function generarNumeroSecreto() {
    numeroSecreto = Math.floor(Math.random()*numeroMaximo)+1;

    // console.log(`El num secreto es: ${numeroSecreto}`);
    // console.log(`La lista es: ${listaNumerosSorteados.sort((a,b) => a-b)}`);

    // Si ya sorteamos todos los números
    if (listaNumerosSorteados.length == numeroMaximo){
        asignarTextoElemento('p', 'Ya se sortearon todos los números posibles')
        document.getElementById('intentar').setAttribute('disabled', true)

    }else{
        // Evalua si en la lista está el número secreto
        if (listaNumerosSorteados.includes(numeroSecreto)){
            // Se aplica la recursividad, se llame asi misma hasta que el número no exista en la lista
            return generarNumeroSecreto();
        }else {
            // En caso no este, lo agregue en la lista y devuelva el número
            listaNumerosSorteados.push(numeroSecreto);
            return numeroSecreto
        } 
    }


}

function verificarIntento(){
    let numeroDeUsuario = parseInt(document.getElementById('valorUsuario').value);
    // console.log(numeroSecreto, numeroDeUsuario)
    intentos++;

    if(numeroDeUsuario === numeroSecreto){
        // El usuario acertó
        asignarTextoElemento('p', `Acertaste el número es ${numeroSecreto}, intentaste ${intentos} ${intentos===1 ?'vez' :'veces'}`);
        document.getElementById('reiniciar').removeAttribute('disabled');
    } else {     
        // El usuario no acertó

        if(intentos == limitadorJuego){
            bloquearJuego();
            condicionesIniciales();
            limpiarCaja();
        }else{
            if(numeroDeUsuario >numeroSecreto){
                asignarTextoElemento('p', `El número secreto es menor, te quedan ${3-intentos} intentos`);
            }else{
                asignarTextoElemento('p', `El número secreto es mayor, te quedan ${3-intentos} intentos`);
            }
            limpiarCaja();
            
        }
    }
    
}

function limpiarCaja(){
    document.getElementById('valorUsuario').value="";
    // document.querySelector('#valorUsuario').value="";
}

// Función para cambiar o agregar contenido a una etiqueta
function asignarTextoElemento(elemento, texto){
    document.querySelector(elemento).innerHTML = texto
    // let elementoHTML = document.querySelector(elemento);
    // console.log(elementoHTML.innerHTML)
    // console.log(elementoHTML, typeof elementoHTML);
    // elementoHTML.innerHTML = texto;
    // console.log(elementoHTML);
    return
}

function condicionesIniciales(){
    asignarTextoElemento('h1', 'Juego del número secreto');
    asignarTextoElemento('p', `Escribe un número del 1 al ${numeroMaximo}`);

    document.getElementById('intentar').removeAttribute('disabled')
    // Generar el número aleatorio
    numeroSecreto = generarNumeroSecreto()
    // Inicializar el número de intentos
    intentos = 0;
}

function reiniciarJuego(){
    // Limpiar Caja
    limpiarCaja()

    // Indicar mensaje de intervalo de números
    // Generar el número aleatorio
    // Inicializar el número de intentos
    condicionesIniciales();

    // Deshabilitar el botón de nuevo juego
    document.getElementById('reiniciar').setAttribute('disabled',true)
    
}

function bloquearJuego(){
    document.getElementById('intentar').setAttribute('disabled',true)
    document.getElementById('reiniciar').setAttribute('disabled',true)
}
// console.log(numeroSecreto);
condicionesIniciales();
// console.log(numeroSecreto);



