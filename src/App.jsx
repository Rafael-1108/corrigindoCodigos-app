import React from 'react';
import './AppComponents.css'; // Vamos colocar o estilo aqui

// Importações dos seus componentes corrigidos
import CartaoUsuario from './components/CartaoUsuario';
import ContadorTravado from './components/ContadorTravado';
import ListaInvisivel from './components/ListaInvisivel';
import PainelAlunos from './components/PainelAlunos';
import ListagemAntiga from './components/ListagemAntiga';
import AlertaPerigoso from './components/AlertaPerigoso';
import BuscaSegura from './components/BuscaSegura';
import Mural from './components/Mural';
import PuxadorInfinito from './components/PuxadorInfinito';
import CaixaVermelha from './components/CaixaVermelha';
import AtualizaOcupacao from './components/AtualizaOcupacao';
import Catalogo from './components/Catalogo';
import PainelVip from './components/PainelVip';
import DepositoDuplo from './components/DepositoDuplo';
import BuscaAtenta from './components/BuscaAtenta';

function App() {
  const produtosExemplo = [{ id: 101, nome: "Teclado" }, { id: 102, nome: "Mouse" }];

  return (
    <div className="container">
      <header>
        <h1>Consertando e
Completando Códigos React</h1>
        <p>15 Auditorias Concluídas</p>
      </header>

      <div className="grid-cards">
        {/* Card 1 */}
        <div className="card">
          <span>Exercício 01</span>
          <h3>Props & Componentes</h3>
          <CartaoUsuario nomePerfil="Douglas" idade={28} />
        </div>

        {/* Card 2 */}
        <div className="card">
          <span>Exercício 02</span>
          <h3>Estado Base (useState)</h3>
          <ContadorTravado />
        </div>

        {/* Card 3 e 5 */}
        <div className="card">
          <span>Exercícios 03 e 05</span>
          <h3>Listas e Iteração (.map)</h3>
          <ListaInvisivel />
          <ListagemAntiga />
        </div>

        {/* Card 4 e 12 */}
        <div className="card">
          <span>Exercícios 04 e 12</span>
          <h3>Objetos e Chaves (Keys)</h3>
          <PainelAlunos />
          <Catalogo produtos={produtosExemplo} />
        </div>

        {/* Card 6 */}
        <div className="card">
          <span>Exercício 06</span>
          <h3>Eventos e Referências</h3>
          <AlertaPerigoso />
        </div>

        {/* Card 7 e 15 */}
        <div className="card">
          <span>Exercícios 07 e 15</span>
          <h3>Inputs e Dependências</h3>
          <BuscaSegura />
          <hr />
          <BuscaAtenta />
        </div>

        {/* Card 8 e 11 */}
        <div className="card">
          <span>Exercícios 08 e 11</span>
          <h3>Imutabilidade (Spread)</h3>
          <Mural />
          <AtualizaOcupacao />
        </div>

        {/* Card 9 */}
        <div className="card">
          <span>Exercício 09</span>
          <h3>Efeito e API (useEffect)</h3>
          <PuxadorInfinito />
        </div>

        {/* Card 10 */}
        <div className="card">
          <span>Exercício 10</span>
          <h3>Estilos In-line</h3>
          <CaixaVermelha />
        </div>

        {/* Card 13 */}
        <div className="card">
          <span>Exercício 13</span>
          <h3>Render Condicional</h3>
          <PainelVip isVip={true} />
        </div>

        {/* Card 14 */}
        <div className="card">
          <span>Exercício 14</span>
          <h3>Functional Updates</h3>
          <DepositoDuplo />
        </div>
      </div>
    </div>
  );
}

export default App;