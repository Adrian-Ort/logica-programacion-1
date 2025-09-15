// Crear referencia al contenedor donde mostraremos resultados
const contenedor = document.getElementById("resultado");

// Función para mostrar mensajes en pantalla (con template literals)
function mostrarMensaje(mensaje) {
    // Agrega un elemento <li> con el mensaje al contenedor
    contenedor.innerHTML += `
        <li>${mensaje}</li>
    `;
}

// Limpia resultados previos (opcional)
contenedor.innerHTML = "";

// Solicitar 3 números al usuario y validar entrada
function solicitarNumero(mensaje) {
    let valor; // Variable para almacenar el valor ingresado
    do {
        valor = prompt(mensaje); // Solicita al usuario un número
        if (valor === null) return null; // Si el usuario cancela, retorna null
    } while (isNaN(valor) || valor.trim() === ""); // Repite si no es número o está vacío
    return parseFloat(valor); // Convierte el valor a número decimal y lo retorna
}

// Solicita el primer número al usuario
let num1 = solicitarNumero("Ingresa el primer número:");
// Solicita el segundo número al usuario
let num2 = solicitarNumero("Ingresa el segundo número:");
// Solicita el tercer número al usuario
let num3 = solicitarNumero("Ingresa el tercer número:");

// Verifica si el usuario canceló alguna entrada
if (num1 === null || num2 === null || num3 === null) {
    // Muestra mensaje de cancelación
    mostrarMensaje("Operación cancelada por el usuario.");
} else {
    // Guardarlos en un arreglo
    let numeros = [num1, num2, num3];

    // Verificar si los tres números son iguales
    if (num1 === num2 && num2 === num3) {
        // Muestra en consola y en pantalla que los números son iguales
        console.log(`Los números son iguales: ${numeros.join(", ")}`);
        mostrarMensaje(`Los números son iguales: ${numeros.join(", ")}`);
    } else {
        // Ordenar de mayor a menor
        let mayorMenor = [...numeros].sort((a, b) => b - a);
        // Ordenar de menor a mayor
        let menorMayor = [...numeros].sort((a, b) => a - b);

        // Mostrar resultados en consola
        console.log(`Ordenados de mayor a menor: ${mayorMenor.join(", ")}`);
        console.log(`Ordenados de menor a mayor: ${menorMayor.join(", ")}`);

        // Mostrar resultados en pantalla
        mostrarMensaje(`Ordenados de mayor a menor: ${mayorMenor.join(", ")}`);
        mostrarMensaje(`Ordenados de menor a mayor: ${menorMayor.join(", ")}`);

        // Identificar mayor, medio y menor usando desestructuración
        let [mayor, medio, menor] = mayorMenor;

        // Mostrar mayor, medio y menor en consola
        console.log(`Mayor: ${mayor} | Medio: ${medio} | Menor: ${menor}`);
        // Mostrar mayor, medio y menor en pantalla
        mostrarMensaje(`Mayor: ${mayor} | Medio: ${medio} | Menor: ${menor}`);
    }
}
