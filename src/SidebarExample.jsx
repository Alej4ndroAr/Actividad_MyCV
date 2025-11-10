import { useState } from 'react';
import './Sidebar.css';

/**
 * Ejemplo de Sidebar personalizado con datos dinámicos
 * Este componente muestra cómo personalizar el Sidebar con props
 */
const SidebarExample = ({ 
  userName = "Nombre Usuario", 
  userEmail = "ejemplo@gmail.com",
  userAvatar = null,
  menuItems = [],
  onMenuItemClick = () => {}
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const toggleSidebar = () => {
    setIsOpen(!isOpen);
  };

  const handleMenuClick = (item) => {
    onMenuItemClick(item);
    console.log(`Clicked on: ${item.label}`);
  };

  const handleSearch = (e) => {
    setSearchQuery(e.target.value);
    console.log(`Searching for: ${e.target.value}`);
  };

  // Menú por defecto si no se proporciona
  const defaultMenuItems = [
    { 
      id: 'new-chat', 
      label: 'Nuevo chat', 
      icon: 'edit',
      action: () => console.log('Nuevo chat clicked')
    },
    { 
      id: 'portfolio', 
      label: 'Portafolio', 
      icon: 'folder',
      action: () => console.log('Portafolio clicked')
    },
    { 
      id: 'recent', 
      label: 'Recientes', 
      icon: 'clock',
      hasArrow: true,
      action: () => console.log('Recientes clicked')
    }
  ];

  const items = menuItems.length > 0 ? menuItems : defaultMenuItems;

  const renderIcon = (iconName) => {
    const icons = {
      edit: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
          <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
        </svg>
      ),
      folder: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"></path>
        </svg>
      ),
      clock: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="12" cy="12" r="10"></circle>
          <polyline points="12 6 12 12 16 14"></polyline>
        </svg>
      )
    };
    return icons[iconName] || icons.edit;
  };

  return (
    <>
      {/* Botón hamburguesa */}
      <button 
        className="hamburger-button" 
        onClick={toggleSidebar}
        aria-label="Toggle menu"
      >
        <div className="hamburger-icon">
          <span></span>
          <span></span>
          <span></span>
        </div>
      </button>

      {/* Overlay */}
      {isOpen && (
        <div 
          className="sidebar-overlay" 
          onClick={toggleSidebar}
        ></div>
      )}

      {/* Sidebar */}
      <aside className={`sidebar ${isOpen ? 'open' : ''}`}>
        <div className="sidebar-content">
          {/* Avatar superior */}
          <div className="sidebar-avatar">
            {userAvatar ? (
              <img src={userAvatar} alt="Avatar" className="avatar-image" />
            ) : (
              <div className="avatar-circle"></div>
            )}
          </div>

          {/* Campo de búsqueda */}
          <div className="search-container">
            <input 
              type="text" 
              placeholder="Buscar..." 
              className="search-input"
              value={searchQuery}
              onChange={handleSearch}
            />
            <button className="search-button" aria-label="Buscar">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="11" cy="11" r="8"></circle>
                <path d="m21 21-4.35-4.35"></path>
              </svg>
            </button>
          </div>

          {/* Menú de opciones dinámico */}
          <nav className="sidebar-menu">
            {items.map((item) => (
              <button 
                key={item.id}
                className="menu-item"
                onClick={() => {
                  handleMenuClick(item);
                  if (item.action) item.action();
                }}
              >
                <span className="menu-icon">
                  {renderIcon(item.icon)}
                </span>
                <span>{item.label}</span>
                {item.hasArrow && (
                  <svg className="menu-arrow" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <polyline points="9 18 15 12 9 6"></polyline>
                  </svg>
                )}
              </button>
            ))}
          </nav>

          {/* Espaciador */}
          <div className="sidebar-spacer"></div>

          {/* Icono de configuración */}
          <button 
            className="settings-button" 
            aria-label="Configuración"
            onClick={() => console.log('Settings clicked')}
          >
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="3"></circle>
              <path d="M12 1v6m0 6v6m-9-9h6m6 0h6"></path>
              <path d="m4.93 4.93 4.24 4.24m5.66 0 4.24-4.24m0 14.14-4.24-4.24m-5.66 0-4.24 4.24"></path>
            </svg>
          </button>

          {/* Perfil de usuario */}
          <div className="user-profile">
            <div className="user-info">
              <div className="user-avatar">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                  <circle cx="12" cy="7" r="4"></circle>
                </svg>
              </div>
              <div className="user-details">
                <div className="user-name">{userName}</div>
                <div className="user-email">{userEmail}</div>
              </div>
            </div>
            <button 
              className="user-menu-button" 
              aria-label="Menú de usuario"
              onClick={() => console.log('User menu clicked')}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <circle cx="12" cy="5" r="2"></circle>
                <circle cx="12" cy="12" r="2"></circle>
                <circle cx="12" cy="19" r="2"></circle>
              </svg>
            </button>
          </div>
        </div>
      </aside>
    </>
  );
};

export default SidebarExample;

/**
 * EJEMPLO DE USO:
 * 
 * import SidebarExample from './SidebarExample';
 * 
 * function App() {
 *   const customMenuItems = [
 *     { 
 *       id: 'dashboard', 
 *       label: 'Dashboard', 
 *       icon: 'folder',
 *       action: () => navigate('/dashboard')
 *     },
 *     { 
 *       id: 'projects', 
 *       label: 'Proyectos', 
 *       icon: 'folder',
 *       action: () => navigate('/projects')
 *     },
 *     { 
 *       id: 'history', 
 *       label: 'Historial', 
 *       icon: 'clock',
 *       hasArrow: true,
 *       action: () => navigate('/history')
 *     }
 *   ];
 * 
 *   return (
 *     <SidebarExample
 *       userName="Juan Pérez"
 *       userEmail="juan@example.com"
 *       menuItems={customMenuItems}
 *       onMenuItemClick={(item) => console.log('Menu item:', item)}
 *     />
 *   );
 * }
 */
