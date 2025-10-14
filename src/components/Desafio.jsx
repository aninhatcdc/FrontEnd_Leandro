import React, { useState } from "react";

const Desafio = () => {
  const valor1 = 15;
  const valor2 = 25;

  const [resultado, setResultado] = useState(null);

  const somarValores = () => {
    const soma = valor1 + valor2;
    console.log(`A soma é: ${soma}`);
    setResultado(soma); 
  };

  return (
    <div>
      <h2>Desafio 1</h2>
      <p>Valor 1: {valor1}</p>
      <p>Valor 2: {valor2}</p>
      <button onClick={somarValores}>Somar Valores</button>
      
      
      {resultado !== null && <p>Resultado: {resultado}</p>}
    </div>
  );
};

export default Desafio;
