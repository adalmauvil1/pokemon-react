import * as ejercicios from './ejercicios.js';
import * as utilidadesPokemon from './pokemon.js';

// Aplica los filtros y el orden elegidos al enviar el formulario.
export function manejarEnvioFiltros(evento) {
  aplicarFiltros(evento, utilidadesPokemon.pokemons);
}

// Compara la altura de los Pokémon seleccionados al pulsar «Comparar altura».
export function manejarCompararAltura() {
  compararSeleccion('altura', utilidadesPokemon.pokemons);
}

// Compara el peso de los Pokémon seleccionados al pulsar «Comparar peso».
export function manejarCompararPeso() {
  compararSeleccion('peso', utilidadesPokemon.pokemons);
}

// Actualiza la selección al cambiar una casilla y aplica el límite de dos Pokémon.
export function manejarSeleccionPokemon(evento) {
  seleccionarPokemon(evento, utilidadesPokemon.pokemons);
}

// Lee cada campo con evento.currentTarget.elements.namedItem(...).
// Conserva '' cuando un campo numérico esté vacío.
// Pasa los valores como argumentos independientes en este orden.
// ejercicios.filtrarYOrdenar(pokemons, nombre, tipo, alturaMin, pesoMax, orden, direccion)
// Pasa el resultado a utilidadesPokemon.mostrarFilas.
export function aplicarFiltros(evento, pokemons) {
  evento.preventDefault();
  const campos = evento.currentTarget.elements;
  const nombre = campos.namedItem('nombre').value;
  const tipo = campos.namedItem('tipo').value;
  const alturaMin = campos.namedItem('alturaMin').value;
  const pesoMax = campos.namedItem('pesoMax').value;
  const orden = campos.namedItem('orden').value;
  const direccion = campos.namedItem('direccion').value;
  //TODO: obtén el resto de campos, llama a la función filtrarYOrdenar y pasa el resultado a la función mostrarFilas
  const pokemonsFiltrados = ejercicios.filtrarYOrdenar(pokemons, nombre, tipo, alturaMin, pesoMax, orden, direccion);
  utilidadesPokemon.mostrarFilas(pokemonsFiltrados);
}

// Usa utilidadesPokemon.leerSeleccion(pokemons) para obtener las fichas marcadas.
// Si hay más de dos, desmarca evento.currentTarget y muestra un aviso.
// En un cambio válido, actualiza el resumen con utilidadesPokemon.mostrarSeleccion y limpia
// el resultado anterior con utilidadesPokemon.mostrarMensaje('').
export function seleccionarPokemon(evento, pokemons) {
  // TODO: limita la selección y actualiza el resumen.
  const seleccionados = utilidadesPokemon.leerSeleccion(pokemons);
  if(seleccionados.length > 2){
    evento.currentTarget.checked = false;
    utilidadesPokemon.mostrarMensaje("Solo puedes seleccionar 2 pokemons")
    return;
  }
  if(seleccionados < 2){
    utilidadesPokemon.mostrarMensaje("Tienes que seleccionar 2 pokemons")
    return;
  }

  utilidadesPokemon.mostrarSeleccion(seleccionados);
  utilidadesPokemon.mostrarMensaje("");

}

// Usa utilidadesPokemon.leerSeleccion(pokemons). Pide dos Pokémon si faltan selecciones.
// Si hay dos, llama a ejercicios.compararAltura o ejercicios.compararPeso según el criterio
// ('altura' o 'peso') y pasa el resultado a utilidadesPokemon.mostrarMensaje.
export function compararSeleccion(criterio, pokemons) {
  // TODO: valida la selección y muestra el resultado.
  const seleccionados = utilidadesPokemon.leerSeleccion(pokemons);

  if(seleccionados.length < 2){
    utilidadesPokemon.mostrarMensaje('Selecciona dos Pokémon para poder compararlos.');
    return;
  }

  let mensaje = "";

  if(criterio === 'altura'){
    mensaje = ejercicios.compararAltura(seleccionados[0], seleccionados[1]);
  }else if(criterio === 'peso'){
    mensaje = ejercicios.compararPeso(seleccionados[0], seleccionados[1]);
  }

  utilidadesPokemon.mostrarMensaje(mensaje);

}
