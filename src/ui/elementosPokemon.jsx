import * as eventos from '../utils/eventos.js';

function crearFila(fila) {
  return (
    <tr key={fila.id} id={'fila-' + fila.id}>
      <td>
        {/* TODO (onChange). Pasa a la casilla la referencia a eventos.manejarSeleccionPokemon. */}
        <input
          type="checkbox"
          aria-label={'Seleccionar a ' + fila.nombre}
          id={'seleccion-' + fila.id}
          onChange={eventos.manejarSeleccionPokemon}
        />
      </td>
      <th scope="row">{fila.nombre}</th>
      <td>{fila.tipos.join(', ')}</td>
      <td>{String(fila.altura).replace('.', ',')} m</td>
      <td>{String(fila.peso).replace('.', ',')} kg</td>
    </tr>
  );
}

// La plantilla de cada elemento se define en el metodo crearFila.
export function crearFilas(pokemons) {
  const filas = [];
  for (const ficha of pokemons) {
    filas.push(crearFila(ficha));
  }
  return filas;
}

function obtenerTipos(pokemons) {
  const tipos = new Set();
  for (const ficha of pokemons) {
    for (const tipo of ficha.tipos) {
      tipos.add(tipo);
    }
  }
  return [...tipos].sort();
}

export function crearOpcionesTipo(pokemons) {
  const opciones = [];
  for (const tipo of obtenerTipos(pokemons)) {
    opciones.push(<option key={tipo} value={tipo}>{tipo}</option>);
  }
  return opciones;
}
