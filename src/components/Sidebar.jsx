import React from 'react';

function Sidebar({ setCurrentPage, isSidebarOpen, toggleSidebar }) {
  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <h1 className="sidebar-logo">{isSidebarOpen ? 'MotoLocadora' : 'ML'}</h1>
        <button onClick={toggleSidebar} className="toggle-btn">
          {isSidebarOpen ? '❮' : '❯'}
        </button>
      </div>
      <nav className="sidebar-nav">
        <ul>
          <li>
            <button onClick={() => setCurrentPage('home')}>
              <span className="icon">🏠</span> 
              {isSidebarOpen && <span className="text">Início</span>}
            </button>
          </li>
          <li>
            <button onClick={() => setCurrentPage('manutencao')}>
              <span className="icon">🔧</span> 
              {isSidebarOpen && <span className="text">Manutenção</span>}
            </button>
          </li>
          <li>
            <button onClick={() => setCurrentPage('acidentes')}>
              <span className="icon">🚨</span> 
              {isSidebarOpen && <span className="text">Acidentes</span>}
            </button>
          </li>
          <li>
            <button onClick={() => setCurrentPage('vistoria')}>
              <span className="icon">✅</span> 
              {isSidebarOpen && <span className="text">Vistoria</span>}
            </button>
          </li>
          <li>
            <button onClick={() => setCurrentPage('financeiro')}>
              <span className="icon">💰</span> 
              {isSidebarOpen && <span className="text">Financeiro</span>}
            </button>
          </li>
          <li>
            <button onClick={() => setCurrentPage('motos')}>
              <span className="icon">🏍️</span> 
              {isSidebarOpen && <span className="text">Nossas Motos</span>}
            </button>
          </li>
        </ul>
      </nav>
    </aside>
  );
}

export default Sidebar;