import React, { useState } from 'react';
import '../css/Financeiro.css';

function Financeiro() {
  const [view, setView] = useState('overview');
  const [form, setForm] = useState({});

  // Dados de exemplo para simulação
  const pendingPayments = [
    { id: 1, descricao: 'Aluguel Semanal (25/08/2025)', valor: 250.00, vencimento: '30/08/2025' },
    { id: 2, descricao: 'Multa por Atraso', valor: 25.00, vencimento: '30/08/2025' },
  ];

  const paymentHistory = [
    { id: 3, descricao: 'Aluguel Semanal (18/08/2025)', valor: 250.00, dataPagamento: '20/08/2025', status: 'Pago' },
    { id: 4, descricao: 'Taxa de Documentação', valor: 50.00, dataPagamento: '19/08/2025', status: 'Pago' },
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handleRequestAgreement = (e) => {
    e.preventDefault();
    console.log('Solicitação de Acordo:', form);
    alert('Sua solicitação de acordo foi enviada com sucesso! Aguarde o nosso contato.');
    setForm({});
    setView('overview');
  };

  const handleDownloadBoleto = () => {
    alert('Simulando o download do boleto do mês. Verifique seus arquivos!');
  };

  const renderView = () => {
    switch (view) {
      case 'overview':
        return (
          <div className="financeiro-overview">
            <h3 className="section-title">Pendências</h3>
            {pendingPayments.length > 0 ? (
              <ul className="payment-list">
                {pendingPayments.map(pagamento => (
                  <li key={pagamento.id} className="payment-item pending">
                    <p><strong>Descrição:</strong> {pagamento.descricao}</p>
                    <p><strong>Valor:</strong> R$ {pagamento.valor.toFixed(2)}</p>
                    <p><strong>Vencimento:</strong> {pagamento.vencimento}</p>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="no-pendencias">Não há pendências no momento. Você está em dia!</p>
            )}

            <h3 className="section-title">Métodos de Pagamento</h3>
            <div className="payment-methods">
              <button className="payment-btn">Cartão</button>
              <button className="payment-btn">Débito</button>
              <button className="payment-btn">Dinheiro</button>
              <button className="payment-btn">PIX</button>
            </div>

            <div className="financeiro-actions">
              <button onClick={() => setView('request-agreement')} className="action-btn">
                Solicitar Acordo
              </button>
              <button onClick={handleDownloadBoleto} className="action-btn">
                Baixar Boleto do Mês
              </button>
              <button onClick={() => setView('history')} className="action-btn">
                Ver Histórico de Pagamentos
              </button>
            </div>
          </div>
        );
      case 'history':
        return (
          <div className="financeiro-history">
            <h3 className="section-title">Histórico de Pagamentos</h3>
            <ul className="payment-list">
              {paymentHistory.map(pagamento => (
                <li key={pagamento.id} className="payment-item paid">
                  <p><strong>Descrição:</strong> {pagamento.descricao}</p>
                  <p><strong>Valor:</strong> R$ {pagamento.valor.toFixed(2)}</p>
                  <p><strong>Data de Pagamento:</strong> {pagamento.dataPagamento}</p>
                </li>
              ))}
            </ul>
            <button onClick={() => setView('overview')} className="back-btn">
              Voltar
            </button>
          </div>
        );
      case 'request-agreement':
        return (
          <div className="financeiro-agreement">
            <h3 className="section-title">Solicitar Acordo</h3>
            <form onSubmit={handleRequestAgreement} className="agreement-form">
              <label>
                Motivo da solicitação:
                <textarea
                  name="motivo"
                  value={form.motivo || ''}
                  onChange={handleInputChange}
                  rows="4"
                  required
                ></textarea>
              </label>
              <button type="submit">Enviar Solicitação</button>
              <button type="button" onClick={() => setView('overview')} className="back-btn">
                Cancelar
              </button>
            </form>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="financeiro-container">
      <h2>Painel Financeiro</h2>
      {renderView()}
    </div>
  );
}

export default Financeiro;