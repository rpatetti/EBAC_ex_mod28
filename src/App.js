import React, { useState } from 'react';

function App() {
  const [altura, setAltura] = useState('');
  const [peso, setPeso] = useState('');
  const [imc, setImc] = useState(null);
  const [classificacao, setClassificacao] = useState('');

  const calcularIMC = (altura, peso) => {
    if (altura > 0 && peso > 0) {
      const alturaM = altura / 100; // converter para metros
      const imcCalc = peso / (alturaM * alturaM);
      setImc(imcCalc.toFixed(2));

      if (imcCalc < 18.5) setClassificacao('Abaixo do peso');
      else if (imcCalc < 24.9) setClassificacao('Peso normal');
      else if (imcCalc < 29.9) setClassificacao('Sobrepeso');
      else if (imcCalc < 34.9) setClassificacao('Obesidade grau 1');
      else if (imcCalc < 39.9) setClassificacao('Obesidade grau 2');
      else setClassificacao('Obesidade grau 3');
    } else {
      setImc(null);
      setClassificacao('');
    }
  };

  const handleChangeAltura = (e) => {
    const valor = e.target.value;
    setAltura(valor);
    calcularIMC(valor, peso);
  };

  const handleChangePeso = (e) => {
    const valor = e.target.value;
    setPeso(valor);
    calcularIMC(altura, valor);
  };

  return (
    <div style={{ padding: '20px' }}>
      <h2>Calculadora IMC</h2>
      <div>
        <label>Altura (cm): </label>
        <input type="number" value={altura} onChange={handleChangeAltura} />
      </div>
      <div>
        <label>Peso (kg): </label>
        <input type="number" value={peso} onChange={handleChangePeso} />
      </div>
      {imc && (
        <div style={{ marginTop: '20px' }}>
          <p>IMC: {imc}</p>
          <p>Classificação: {classificacao}</p>
        </div>
      )}
    </div>
  );
}

export default App;
