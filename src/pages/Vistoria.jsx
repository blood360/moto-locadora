import React, { useState } from 'react';
import '../css/Vistoria.css';

function Vistoria() {
  const [form, setForm] = useState({});
  const [images, setImages] = useState([]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handleImageChange = (e) => {
    const files = Array.from(e.target.files);
    setImages(files);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Dados da Vistoria:', form);
    console.log('Imagens:', images);
    alert('Vistoria registrada com sucesso! Simulando envio para CRM/WhatsApp.');
    setForm({});
    setImages([]);
  };

  return (
    <div className="vistoria-container">
      <h2>Registrar Vistoria da Moto</h2>
      <form onSubmit={handleSubmit} className="form-vistoria">
        <label>
          Tipo de Vistoria:
          <select name="tipo" value={form.tipo || ''} onChange={handleInputChange} required>
            <option value="">Selecione...</option>
            <option value="entrega">Vistoria de Entrega</option>
            <option value="mensal">Vistoria Mensal</option>
            <option value="devolucao">Vistoria de Devolução</option>
          </select>
        </label>
        <label>
          Observações:
          <textarea
            name="observacoes"
            value={form.observacoes || ''}
            onChange={handleInputChange}
            required
          ></textarea>
        </label>
        <label>
          Anexar Fotos da Moto:
          <input
            type="file"
            name="imagens"
            onChange={handleImageChange}
            multiple
            accept="image/*"
            required
          />
        </label>
        {images.length > 0 && (
          <div className="image-preview-container">
            <h3>Imagens a serem enviadas:</h3>
            <div className="image-grid">
              {images.map((image, index) => (
                <img key={index} src={URL.createObjectURL(image)} alt={`Preview ${index}`} className="image-preview" />
              ))}
            </div>
          </div>
        )}
        <button type="submit">Enviar Vistoria</button>
      </form>
    </div>
  );
}

export default Vistoria;