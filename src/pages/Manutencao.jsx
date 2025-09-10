import React, { useState } from 'react';
import '../css/Manutencao.css';

function Manutencao() {
  const [form, setForm] = useState({});

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Dados de Manutenção:', form);
    alert('Manutenção registrada com sucesso! Simulando envio para CRM/WhatsApp.');
    setForm({}); 
  };

  return (
    <div className="manutencao-container">
      <h2>Registrar Manutenção</h2>
      <form onSubmit={handleSubmit} className="form-manutencao">
        <label>
          Descrição da Manutenção:
          <textarea
            name="descricao"
            value={form.descricao || ''}
            onChange={handleInputChange}
            required
          ></textarea>
        </label>
        <label>
          Anexar Fotos e Notas Fiscais:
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

export default Manutencao;