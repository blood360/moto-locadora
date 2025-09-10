import React from 'react';
import '../css/Motos.css';

function Motos() {
  const motos = [
    {
      id: 1,
      modelo: 'Honda Biz 125',
      imagem: 'https://via.placeholder.com/400x300.png?text=Honda+Biz+125',
      calcao: 500.00,
      aluguelSemanal: 250.00,
    },
    {
      id: 2,
      modelo: 'Yamaha Factor 150',
      imagem: 'https://via.placeholder.com/400x300.png?text=Yamaha+Factor+150',
      calcao: 600.00,
      aluguelSemanal: 280.00,
    },
    {
      id: 3,
      modelo: 'Honda CG 160 Fan',
      imagem: 'https://br.pinterest.com/pin/673780794293846229/',
      calcao: 700.00,
      aluguelSemanal: 300.00,
    },
  ];

  return (
    <div className="motos-container">
      <h2>Conheça Nossas Motos</h2>
      <br />
      <p>Confira nossa frota de motos disponíveis para locação e seus respectivos valores.</p>
      
      <div className="motos-grid">
        {motos.map(moto => (
          <div key={moto.id} className="moto-card">
            <img src={moto.imagem} alt={`Foto da ${moto.modelo}`} className="moto-imagem" />
            <div className="moto-info">
              <h3>{moto.modelo}</h3>
              <p><strong>Calção:</strong> R$ {moto.calcao.toFixed(2)}</p>
              <p><strong>Aluguel Semanal:</strong> R$ {moto.aluguelSemanal.toFixed(2)}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Motos;