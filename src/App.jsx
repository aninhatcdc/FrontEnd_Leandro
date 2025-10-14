
import React from "react";
import Desafio from "./components/Desafio";
import minhaImagem from "./assets/gabigol2.jpg";


function App() {
  return (
    <div>
    
      <img src={minhaImagem} alt="Descrição da imagem" />
      <h1> Gabigol 89' Gabigol 91'</h1>
      <Desafio />
    </div>
  );
}

export default App;
