import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Home from './pages/Home';
import Manutencao from './pages/Manutencao';
import Acidentes from './pages/Acidentes';
import Vistoria from './pages/Vistoria';
import Financeiro from './pages/Financeiro';
import Motos from './pages/Motos';

import './css/General.css';

function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'manutencao':
        return <Manutencao />;
      case 'acidentes':
        return <Acidentes />;
      case 'vistoria':
        return <Vistoria />;
      case 'financeiro':
        return <Financeiro />;
      case 'motos':
        return <Motos />;
      default:
        return <Home />;
    }
  };

  return (
    <div className={`app-container ${isSidebarOpen ? 'sidebar-open' : 'sidebar-closed'}`}>
      <Sidebar setCurrentPage={setCurrentPage} isSidebarOpen={isSidebarOpen} toggleSidebar={toggleSidebar} />
      <main className="content-container">
        {renderPage()}
      </main>
    </div>
  );
}

export default App;