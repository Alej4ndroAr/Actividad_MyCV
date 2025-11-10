# Barra Lateral Desplegable (Sidebar)

## Descripción
Componente React que implementa una barra lateral desplegable con animación suave, inspirado en el diseño de la imagen proporcionada. El componente incluye navegación, búsqueda, perfil de usuario y configuración.

## Características Implementadas

### ✅ Diseño Visual
- **Fondo degradado azul**: De #87CEEB a #6BB6D8
- **Avatar circular**: En la parte superior con efecto translúcido
- **Diseño responsive**: Se adapta a diferentes tamaños de pantalla
- **Overlay oscuro**: Fondo semitransparente cuando está abierto

### ✅ Funcionalidades
1. **Botón Hamburguesa**
   - Posición fija en la esquina superior izquierda
   - Tres líneas horizontales (icono clásico)
   - Borde redondeado con efecto hover

2. **Campo de Búsqueda**
   - Placeholder "Buscar..."
   - Icono de lupa a la derecha
   - Fondo blanco translúcido con efecto focus
   - Bordes redondeados (border-radius: 25px)

3. **Menú de Navegación**
   - **Nuevo chat**: Icono de lápiz/editar
   - **Portafolio**: Icono de carpeta
   - **Recientes**: Icono de reloj con flecha derecha
   - Efectos hover: Cambio de color y desplazamiento a la derecha
   - Fondo translúcido con bordes redondeados

4. **Botón de Configuración**
   - Icono de engranaje
   - Efecto de rotación al hacer hover (90 grados)
   - Ubicado en la parte inferior

5. **Perfil de Usuario**
   - Avatar con icono de usuario
   - Nombre: "Nombre Usuario"
   - Email: "ejemplo@gmail.com"
   - Botón de menú (tres puntos verticales)
   - Fondo translúcido

### ✅ Animaciones
- **Deslizamiento suave**: Transición de 0.3s ease-in-out
- **Fade in del overlay**: Animación de opacidad
- **Hover effects**: En todos los elementos interactivos
- **Transform effects**: Desplazamiento y rotación

## Archivos Creados

### 1. `src/Sidebar.jsx`
Componente principal con toda la lógica y estructura HTML.

**Estado:**
```javascript
const [isOpen, setIsOpen] = useState(false);
```

**Funciones:**
- `toggleSidebar()`: Abre/cierra la barra lateral

**Estructura:**
- Botón hamburguesa
- Overlay (para cerrar al hacer clic fuera)
- Sidebar con todo el contenido

### 2. `src/Sidebar.css`
Estilos completos del componente con:
- Animaciones CSS
- Efectos hover y focus
- Diseño responsive
- Transiciones suaves

## Uso

### Importar el componente:
```javascript
import Sidebar from './Sidebar'
```

### Usar en tu aplicación:
```javascript
function App() {
  return (
    <>
      <Sidebar />
      <div className="main-content">
        {/* Tu contenido aquí */}
      </div>
    </>
  )
}
```

## Personalización

### Cambiar colores:
En `Sidebar.css`, modifica las siguientes variables:

```css
/* Fondo de la sidebar */
.sidebar {
  background: linear-gradient(180deg, #87CEEB 0%, #6BB6D8 100%);
}

/* Color de los iconos y texto */
.menu-icon {
  color: #1a1a1a;
}
```

### Cambiar ancho:
```css
.sidebar {
  width: 300px; /* Cambia este valor */
}
```

### Modificar velocidad de animación:
```css
.sidebar {
  transition: transform 0.3s ease-in-out; /* Cambia 0.3s */
}
```

## Interacciones

1. **Abrir sidebar**: Click en el botón hamburguesa
2. **Cerrar sidebar**: 
   - Click en el overlay oscuro
   - Click en el botón hamburguesa nuevamente
3. **Buscar**: Escribir en el campo de búsqueda
4. **Navegar**: Click en cualquier opción del menú
5. **Configuración**: Click en el icono de engranaje
6. **Menú de usuario**: Click en los tres puntos del perfil

## Responsive Design

### Desktop (> 768px)
- Ancho: 300px
- Todos los elementos visibles

### Tablet (≤ 768px)
- Ancho: 280px
- Ajustes menores en padding

### Mobile (≤ 480px)
- Ancho: 100% (máximo 320px)
- Optimizado para pantallas pequeñas

## Tecnologías Utilizadas

- **React**: Componente funcional con hooks
- **CSS3**: Animaciones y transiciones
- **SVG**: Iconos vectoriales escalables
- **Flexbox**: Layout responsive

## Mejoras Futuras (Opcionales)

1. Agregar funcionalidad real a los botones
2. Implementar búsqueda funcional
3. Conectar con un sistema de autenticación
4. Agregar más opciones de menú
5. Implementar temas (claro/oscuro)
6. Agregar notificaciones
7. Persistir estado (localStorage)

## Compatibilidad

- ✅ Chrome/Edge (últimas versiones)
- ✅ Firefox (últimas versiones)
- ✅ Safari (últimas versiones)
- ✅ Navegadores móviles

## Notas Importantes

- El componente usa `position: fixed` para el sidebar y el botón hamburguesa
- El overlay tiene `z-index: 999` y el sidebar `z-index: 1000`
- Todos los iconos son SVG inline (no requiere librerías externas)
- El componente es completamente autónomo y reutilizable

## Créditos

Diseño basado en la imagen proporcionada: `uploads/accion_d_menu1.jpg`
Implementado con React + CSS puro (sin dependencias externas)
