//Professor eu não consegui adicionar o body para mudar a cor de fundo, porque estava dando um erro que travava o navegador, não sei o motivo. Mas o resto tá ok.
import React, { useState } from 'react';
import './App.css';

function App() {

  const [alcool, setAlcool] = useState('');
  const [gasolina, setGasolina] = useState('');
  const [resultado, setResultado] = useState(null);
  const [mensagem, setMensagem] = useState('');

  function parsePreco(texto) {
    if (!texto) return NaN;
    const limpo = texto
      .replace(/\s/g, '')
      .replace('R$', '')
      .replace(',', '.')
      .replace(/[^0-9.]/g, '');
    return parseFloat(limpo);
  }

  function calcular() {
    const a = parsePreco(alcool);
    const g = parsePreco(gasolina);

    if (isNaN(a) || isNaN(g)) {
      setResultado(null);
      setMensagem('Digite valores válidos para álcool e gasolina.');
      return;
    }
    if (g === 0) {
      setResultado(null);
      setMensagem('Gasolina não pode ser zero.');
      return;
    }
    if (a < 0 || g < 0) {
      setResultado(null);
      setMensagem('Valores negativos não são válidos.');
      return;
    }

    const razao = a / g;
    const razaoExibicao = Number(razao.toFixed(2));

    const texto = razao < 0.7
      ? 'Mais vantajoso abastecer com álcool.'
      : 'Mais vantajoso abastecer com gasolina.';

    setResultado(razaoExibicao);
    setMensagem(`${texto} (razão: ${razaoExibicao})`);
  }

  return (
    <div className="app" style={{ maxWidth: 600, margin: '40px auto', textAlign: 'center' }}>
      <h1>Qual a melhor opção?</h1>

      <form onSubmit={(e) => e.preventDefault()}>
        <div style={{ marginBottom: 12 }}>
          <label>Álcool (R$/litro):</label><br />
          <input
            value={alcool}
            onChange={(e) => setAlcool(e.target.value)}
            placeholder="Ex: 4,29"
            style={{ width: '80%', padding: 8 }}
          />
        </div>

        <div style={{ marginBottom: 12 }}>
          <label>Gasolina (R$/litro):</label><br />
          <input
            value={gasolina}
            onChange={(e) => setGasolina(e.target.value)}
            placeholder="Ex: 6,32"
            style={{ width: '80%', padding: 8 }}
          />
        </div>

        <button type="button" onClick={calcular} style={{ padding: '10px 20px' }}>
          Calcular
        </button>
      </form>

      {resultado !== null && (
        <div className="resultado" style={{ marginTop: 20 }}>
          <p>Razão (álcool / gasolina): <strong>{resultado}</strong></p>
          <p>{mensagem}</p>
        </div>
      )}
    </div>

  );
}

export default App;
