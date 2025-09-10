import React, { useState } from 'react';
import '../css/Acidentes.css';

function Acidentes() {
  const [form, setForm] = useState({});

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Dados do Acidente:', form);
    alert('Acidente/Sinistro registrado! Simulando envio para CRM/WhatsApp.');
    setForm({}); 
  };

  return (
    <div className="acidentes-container">
      <h2>Registrar Acidente/Sinistro</h2>
      <form onSubmit={handleSubmit} className="form-acidentes">
        <label>
          Descrição do Acidente:
          <textarea
            name="descricao"
            value={form.descricao || ''}
            onChange={handleInputChange}
            required
          ></textarea>
        </label>
        <label>
          Anexar Fotos:
          <input
            type="file"
            name="arquivos"
            multiple
            required
          />
        </label>
        <button type="submit">Enviar Registro</button>
      </form>
    </div>
  );
}

export default Acidentes;