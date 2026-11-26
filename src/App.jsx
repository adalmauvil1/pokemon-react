import * as listado from './pages/ListadoPokemon.jsx';

export function App() {
  return (
    <>
      <header className="barra">Pokémon React</header>
      <main><listado.ListadoPokemon /></main>
      <footer>DAM2 · Desarrollo Web en Entorno Cliente</footer>
    </>
  );
}
