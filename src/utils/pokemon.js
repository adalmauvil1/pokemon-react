const URL_API = 'https://pokeapi.co/api/v2';
export const LIMITE = 24;

async function obtenerJSON(url) {
  const respuesta = await fetch(url);
  if (!respuesta.ok) throw new Error('Error HTTP ' + respuesta.status);
  return respuesta.json();
}

// Carga resuelta. El listado devuelve nombres y enlaces.
// Las fichas proporcionan las medidas y los tipos que necesita la tabla.
export async function cargarPokemon() {
  const listado = await obtenerJSON(URL_API + '/pokemon?limit=' + LIMITE);
  const peticiones = [];
  for (const resultado of listado.results) {
    peticiones.push(obtenerJSON(resultado.url));
  }

  const fichas = await Promise.all(peticiones);
  const pokemons = [];

  for (const ficha of fichas) {
    const tipos = [];
    for (const entrada of ficha.types) {
      tipos.push(entrada.type.name);
    }

    pokemons.push({
      id: ficha.id,
      nombre: ficha.name,
      tipos,
      altura: ficha.height / 10,
      peso: ficha.weight / 10,
    });
  }

  function compararPorNombre(pokemon1, pokemon2) {
    return pokemon1.nombre.localeCompare(pokemon2.nombre);
  }

  pokemons.sort(compararPorNombre);
  return pokemons;
}

// La petición se ejecuta una vez, al cargar este módulo.
export const pokemons = await cargarPokemon();

// Ordena las filas visibles y desmarca las casillas de las filas ocultas.
export function mostrarFilas(pokemons) {
  const tabla = document.getElementById('filas-pokemon');
  const filasVisibles = new Set();

  for (const pokemon of pokemons) {
    const fila = document.getElementById('fila-' + pokemon.id);
    filasVisibles.add(fila);
    tabla.append(fila);
  }

  let seleccionCambiada = false;
  for (const fila of tabla.rows) {
    fila.hidden = !filasVisibles.has(fila);
    const casilla = fila.querySelector('input[type="checkbox"]');
    if (fila.hidden && casilla.checked) {
      casilla.checked = false;
      seleccionCambiada = true;
    }
  }

  if (seleccionCambiada) {
    mostrarSeleccion(leerSeleccion(pokemons));
    mostrarMensaje('');
  }

  document.getElementById('cantidad-pokemon').textContent = pokemons.length;
  document.getElementById('sin-coincidencias').hidden = pokemons.length > 0;
}

export function leerSeleccion(pokemons) {
  const pokemonsSeleccionados = [];
  for (const ficha of pokemons) {
    if (document.getElementById('seleccion-' + ficha.id).checked) {
      pokemonsSeleccionados.push(ficha);
    }
  }
  return pokemonsSeleccionados;
}

export function mostrarSeleccion(pokemons) {
  const nombres = [];
  for (const ficha of pokemons) {
    nombres.push(ficha.nombre);
  }
  document.getElementById('seleccion-pokemon').textContent =
    'Seleccionados (' + pokemons.length + '/2) · ' + (nombres.join(', ') || 'Ninguno');
}

export function mostrarMensaje(texto) {
  document.getElementById('resultado-comparacion').textContent = texto;
}
