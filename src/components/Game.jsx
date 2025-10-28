import { useState, useEffect } from "react";
import { characters } from "../data/characters";
import './Game.css';

export default function Game() {
  const [modo, setModo] = useState("classico"); // classico | tempo | tema | aleatorio
  const [categoriaTema, setCategoriaTema] = useState("todos");

  const [personagem, setPersonagem] = useState(null);
  const [dicaIndex, setDicaIndex] = useState(0);
  const [perguntasCount, setPerguntasCount] = useState(0);

  const [pontos, setPontos] = useState(100);
  const [tempoRestante, setTempoRestante] = useState(90);

  const [telaOculta, setTelaOculta] = useState(false);
  const [revelado, setRevelado] = useState(false);

  function filtrarPorTema(lista) {
    if (categoriaTema === "todos") return lista;
    return lista.filter(c => c.categoria.toLowerCase() === categoriaTema.toLowerCase());
  }

  function sortear() {
    const base = modo === "tema" ? filtrarPorTema(characters) : characters;

    if (base.length === 0) {
      alert("Não há personagens nessa categoria.");
      return;
    }

    const r = Math.floor(Math.random() * base.length);
    setPersonagem(base[r]);
    setDicaIndex(0);
    setPerguntasCount(0);
    setTelaOculta(false);
    setRevelado(false);
    setPontos(100);
    setTempoRestante(90);
  }

  function mostrarProximaDica() {
    if (!personagem) return;
    const proximo = dicaIndex + 1;
    if (proximo >= personagem.dicas.length) return;
    const nivel = personagem.dicas[proximo].nivel || 1;
    const custo = nivel * 8;
    setPontos(prev => Math.max(prev - custo, 0));
    setDicaIndex(proximo);
  }

  function contarPergunta() {
    setPontos(prev => Math.max(prev - 5, 0));
    setPerguntasCount(p => p + 1);
  }

  function ocultarTela() {
    setTelaOculta(true);
  }

  function revelarResposta() {
    setRevelado(true);
    setTelaOculta(false);
  }

  function limpar() {
    setPersonagem(null);
    setTelaOculta(false);
    setRevelado(false);
  }

  useEffect(() => {
    if (modo !== "tempo" || !personagem || revelado) return;
    if (tempoRestante <= 0) {
      revelarResposta();
      return;
    }
    const t = setInterval(() => {
      setTempoRestante(s => s - 1);
    }, 1000);
    return () => clearInterval(t);
  }, [modo, personagem, revelado, tempoRestante]);

  return (
    <div className="game-container">
      <h2>Quem Sou Eu?</h2>

      {!personagem && (
        <>
          <h3>Selecione o modo</h3>
          <select value={modo} onChange={e => setModo(e.target.value)}>
            <option value="classico">Clássico</option>
            <option value="tempo">Cronometrado</option>
            <option value="tema">Desafio Temático</option>
            <option value="aleatorio">Aleatório</option>
          </select>

          {modo === "tema" && (
            <div className="tema-section">
              <label>Tema: </label>
              <select value={categoriaTema} onChange={e => setCategoriaTema(e.target.value)}>
                <option value="todos">Todos</option>
                <option value="Música">Música</option>
                <option value="Cinema e TV">Cinema & TV</option>
                <option value="Esportes">Esportes</option>
                <option value="Tecnologia e Empreendedorismo">Tecnologia & Empreendedorismo</option>
                <option value="Ciência e Influência">Ciência & Influência</option>
                <option value="Política">Política</option>
                <option value="Personagem">Personagem</option>
              </select>
            </div>
          )}

          <button onClick={sortear} className="btn-sortear">Sortear personagem</button>
        </>
      )}

      {personagem && (
        <div className="personagem-container">

          {modo === "tempo" && !revelado && (
            <h3>Tempo restante: {tempoRestante}s</h3>
          )}

          {!telaOculta && !revelado && (
            <div className="personagem-card">
              <h3>{personagem.nome}</h3>
              {personagem.foto && <img src={personagem.foto} alt={personagem.nome} />}
              <p><strong>Categoria:</strong> {personagem.categoria}</p>
              {personagem.nascimento && <p><strong>Nascimento / Ano:</strong> {personagem.nascimento}</p>}
              {personagem.obras && personagem.obras.length > 0 && (
                <p><strong>Principais obras:</strong> {personagem.obras.join(", ")}</p>
              )}
              {personagem.tags && <p><strong>Tags:</strong> {personagem.tags.join(" · ")}</p>}

              <div className="dica-section">
                <p><strong>Dica atual:</strong> {personagem.dicas[dicaIndex].texto} (Nível {personagem.dicas[dicaIndex].nivel})</p>
                {dicaIndex < personagem.dicas.length - 1 && (
                  <button onClick={mostrarProximaDica}>Mostrar próxima dica (-pts)</button>
                )}
              </div>

              <div className="perguntas-section">
                <p><strong>Perguntas feitas:</strong> {perguntasCount}</p>
                <button onClick={contarPergunta}>Registrar pergunta (-5 pts)</button>
              </div>

              <div className="acoes-section">
                <button onClick={ocultarTela}>Esconder tela</button>
                <button onClick={revelarResposta}>Revelar</button>
                <button onClick={limpar}>Cancelar / Novo</button>
              </div>

              <p><strong>Pontos atuais:</strong> {pontos}</p>
            </div>
          )}

          {telaOculta && !revelado && (
            <div className="tela-oculta">
              <h4>Tela oculta</h4>
              <p>Passe o dispositivo para o outro jogador</p>
              <button onClick={() => setTelaOculta(false)}>Mostrar</button>
            </div>
          )}

          {revelado && (
            <div className="revelado-card">
              <h3>Personagem revelado: {personagem.nome}</h3>
              <p><strong>Pontuação final:</strong> {pontos}</p>
              <p><strong>Perguntas feitas:</strong> {perguntasCount}</p>
              <div>
                <button onClick={sortear}>Próxima rodada</button>
                <button onClick={limpar}>Voltar à home</button>
              </div>
            </div>
          )}

        </div>
      )}
    </div>
  );
}
