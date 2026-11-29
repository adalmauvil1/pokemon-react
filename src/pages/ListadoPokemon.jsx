import * as elementos from '../ui/elementosPokemon.jsx';
import * as eventos from '../utils/eventos.js';
import * as utilidadesPokemon from '../utils/pokemon.js';

export function ListadoPokemon() {
  const pokemons = utilidadesPokemon.pokemons;
  const opcionesTipo = elementos.crearOpcionesTipo(pokemons);
  const filas = elementos.crearFilas(pokemons);
  return (
    <>
      <h1>Listado Pokémon</h1>
      <p>Catálogo de los primeros {utilidadesPokemon.LIMITE} Pokémon de PokeAPI. Selecciona dos para compararlos.</p>
      <details>
        <summary>Instrucciones de la práctica</summary>
        <ol>
          <li>Completa las funciones de <code>utils/ejercicios.js</code> y <code>utils/eventos.js</code>.</li>
          <li>Enlaza los manejadores proporcionados en <code>utils/eventos.js</code> al <code>onSubmit</code> del formulario, al <code>onClick</code> de cada botón de comparación y al <code>onChange</code> de la casilla de selección. Pasa cada función por referencia, sin paréntesis.</li>
          <li>Comprueba los filtros combinados, el límite de dos selecciones, la altura y el peso. Comprueba que un Pokémon se desmarca si un filtro lo oculta. Prueba también un empate y una comparación con un solo Pokémon.</li>
        </ol>
      </details>

      {/* TODO (onSubmit). Pasa al formulario la referencia a eventos.manejarEnvioFiltros. */}
      <form className="filtros" onSubmit={eventos.manejarEnvioFiltros}>
        <label>Nombre<input name="nombre" type="search" /></label>
        <label>Tipo
          <select name="tipo">
            <option value="">Todos</option>
            {opcionesTipo}
          </select>
        </label>
        <label>Altura mínima (m)<input name="alturaMin" type="number" min="0" step="any" /></label>
        <label>Peso máximo (kg)<input name="pesoMax" type="number" min="0" step="any" /></label>
        <label>Ordenar por
          <select name="orden">
            <option value="nombre">Nombre</option>
            <option value="altura">Altura</option>
            <option value="peso">Peso</option>
          </select>
        </label>
        <label>Dirección
          <select name="direccion">
            <option value="asc">Ascendente</option>
            <option value="desc">Descendente</option>
          </select>
        </label>
        <button type="submit">Aplicar filtros</button>
      </form>

      <section className="comparacion" aria-labelledby="titulo-comparacion">
        <h2 id="titulo-comparacion">Comparar Pokémon</h2>
        <p id="seleccion-pokemon" aria-live="polite">Seleccionados (0/2) · Ninguno</p>
        {/* TODO (onClick). Pasa la referencia a eventos.manejarCompararAltura al botón «Comparar altura»
            y la referencia a eventos.manejarCompararPeso al botón «Comparar peso». */}
        <button type="button" onClick={eventos.manejarCompararAltura}>Comparar altura</button>
        <button type="button" onClick={eventos.manejarCompararPeso}>Comparar peso</button>
        <output id="resultado-comparacion" aria-live="polite" />
      </section>

      <p role="status"><span id="cantidad-pokemon">{pokemons.length}</span> de {pokemons.length} Pokémon</p>
      <p id="sin-coincidencias" hidden>No hay Pokémon que coincidan con los filtros.</p>
      <div className="tabla">
        <table>
          <thead>
            <tr>
              <th scope="col">Seleccionar</th>
              <th scope="col">Nombre</th>
              <th scope="col">Tipos</th>
              <th scope="col">Altura</th>
              <th scope="col">Peso</th>
            </tr>
          </thead>
          <tbody id="filas-pokemon">
            {filas}
          </tbody>
        </table>
      </div>
    </>
  );
}
