// EJERCICIOS. Completa los cuerpos y conserva los comentarios.

// Cada comparador devuelve un número negativo si pokemon1 va antes,
// positivo si va después y 0 si empatan.
function compararPorNombre(pokemon1, pokemon2) {
  // TODO: compara por nombre en orden ascendente.
  return 0;
}

function compararPorAltura(pokemon1, pokemon2) {
  // TODO: compara por altura en orden ascendente.
  return 0;
}

function compararPorPeso(pokemon1, pokemon2) {
  // TODO: compara por peso en orden ascendente.
  return 0;
}

// pokemons es un array de objetos. Un pokemon tiene este formato:
// { id: 1, nombre: 'bulbasaur', tipos: ['planta', 'veneno'], altura: 0.7, peso: 6.9 }
// Accede a sus campos con pokemon.id,
// pokemon.nombre, pokemon.tipos, pokemon.altura y pokemon.peso.
// tipos es un array de cadenas. altura está en metros y peso en kilogramos.
//
// Devuelve un array nuevo con los Pokémon que cumplan todos los filtros activos.
// Busca el nombre por coincidencia parcial. Ignora mayúsculas y espacios
// al principio y al final del texto que introduce el usuario.
// Para el tipo, basta con que uno de los elementos de pokemon.tipos coincida.
//
// Elige el comparador según el valor de orden ('nombre', 'altura' o 'peso').
// Pasa ese comparador a sort() para ordenar el resultado de forma ascendente.
// Si direccion vale 'desc', usa reverse() después de ordenar.
// sort() y reverse() modifican el array sobre el que se llaman. Úsalos sobre
// el resultado del filtrado para conservar el array recibido.
export function filtrarYOrdenar(pokemons, nombre, tipo, alturaMin, pesoMax, orden, direccion) {
  // TODO: aplica los filtros y ordena el resultado.
  return pokemons.slice();
}

// Devuelve un mensaje que incluya ambos nombres, sus valores con unidades
// y el Pokémon con mayor altura, o un empate si las alturas son iguales.
// Ejemplo: "bulbasaur mide 0.7 m y charmander mide 0.6 m. bulbasaur es el más alto."
export function compararAltura(primero, segundo) {
  // TODO: compara las alturas en metros.
  return 'Ejercicio pendiente: comparar altura.';
}

// Devuelve un mensaje equivalente para el peso en kilogramos.
// Ejemplo: "bulbasaur pesa 6.9 kg y charmander pesa 8.5 kg. charmander pesa más."
export function compararPeso(primero, segundo) {
  // TODO: compara los pesos en kilogramos.
  return 'Ejercicio pendiente: comparar peso.';
}
