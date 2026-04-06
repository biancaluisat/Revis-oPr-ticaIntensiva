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
import './App.css';

import './App.css';

export default function App() {
  return (
    <div className="app"> {/* 👈 AQUI! envolve tudo */}

      <h1>🚀 Laboratório de React</h1>

      <hr />
      <CartaoUsuario nomePerfil="João" idade={25} />

      <hr />
      <ContadorTravado />

      <hr />
      <ListaInvisivel />

      <hr />
      <PainelAlunos />

      <hr />
      <ListagemAntiga />

      <hr />
      <AlertaPerigoso />

      <hr />
      <BuscaSegura />

      <hr />
      <Mural />

      <hr />
      <PuxadorInfinito />

      <hr />
      <CaixaVermelha />

      <hr />
      <AtualizaOcupacao />

      <hr />
      <Catalogo produtos={produtos} />

      <hr />
      <PainelVip isVip={true} />

      <hr />
      <DepositoDuplo />

      <hr />
      <BuscaAtenta />

    </div>
  );
}
