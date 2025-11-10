import Sidebar from './Sidebar'
import './App.css'

function App() {
  return (
    <>
      <Sidebar />
      <div className="main-content">
        <h1>Barra Lateral Desplegable</h1>
        <p>Haz clic en el menú hamburguesa para abrir la barra lateral</p>
        <div className="content-card">
          <h2>Características:</h2>
          <ul>
            <li>✓ Animación suave de deslizamiento</li>
            <li>✓ Avatar de usuario</li>
            <li>✓ Campo de búsqueda</li>
            <li>✓ Menú de navegación con iconos</li>
            <li>✓ Configuración</li>
            <li>✓ Perfil de usuario</li>
            <li>✓ Diseño responsive</li>
          </ul>
        </div>
      </div>
    </>
  )
}

export default App
