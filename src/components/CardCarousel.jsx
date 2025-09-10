import React, { useState, useEffect } from 'react';

const carouselItems = [
  {
    title: 'Boleto Online!',
    text: 'Agora você pode solicitar e pagar o seu boleto semanal diretamente pelo nosso site. Simples e rápido!',
    type: 'info',
  },
  {
    title: 'Nossas Motos',
    text: 'Confira nossa frota de motos disponíveis para locação. Encontre a ideal para você!',
    type: 'image',
    imageUrl: 'https://i.pinimg.com/736x/7f/3c/7b/7f3c7be270c05b0579310d701b2d3727.jpg',
  },
  {
    title: 'Novos Serviços!',
    text: 'Conheça nossos novos serviços de assistência 24h e seguro. Sua segurança é nossa prioridade.',
    type: 'info',
  },
];

function CardCarousel() {
  const [currentItemIndex, setCurrentItemIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentItemIndex((prevIndex) => 
        (prevIndex + 1) % carouselItems.length
      );
    }, 5000); 
    return () => clearInterval(interval);
  }, []);

  const currentItem = carouselItems[currentItemIndex];

  return (
    <div className="card-carousel">
      {currentItem.type === 'image' ? (
        <img src={currentItem.imageUrl} alt={currentItem.title} className="carousel-image" />
      ) : (
        <div className="carousel-content">
          <h3 className="carousel-title">{currentItem.title}</h3>
          <p className="carousel-text">{currentItem.text}</p>
        </div>
      )}
    </div>
  );
}

export default CardCarousel;