
import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();

  function iniciarJogo() {
    navigate("/game");
  }

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Quem Sou Eu?</h1>
      <p>Prepare-se para adivinhar o personagem do seu amigo.</p>
      <button onClick={iniciarJogo}>Iniciar Jogo</button>
    </div>
  );
}
