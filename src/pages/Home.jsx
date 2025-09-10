import React from 'react';
import CardCarousel from '../components/CardCarousel';
import '../css/Home.css';

function Home() {
  return (
    <div className="home-container">
      <CardCarousel />
      <div className="home-content">
        <h2>Seja bem-vindo(a) à Locadora de Motos!</h2>
        <p>
          Aqui você gerencia tudo sobre a sua moto alugada de forma simples e rápida.
          Use o menu ao lado para registrar manutenções, acidentes ou para fazer suas vistorias.
        </p>
      </div>
    </div>
  );
}

export default Home;