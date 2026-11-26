import * as React from 'react';
import * as ReactDOM from 'react-dom/client';
import * as aplicacion from './App.jsx';
import './index.css';

// Buscamos el contenedor declarado en index.html y creamos una raíz de React.
const root = ReactDOM.createRoot(document.getElementById('root'));

// render muestra App dentro del contenedor. Las etiquetas con mayúscula
// representan componentes de React; las minúsculas representan elementos HTML.
root.render(
  <React.StrictMode>
    <aplicacion.App />
  </React.StrictMode>,
);
