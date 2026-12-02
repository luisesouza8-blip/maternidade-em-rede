
import { useState } from "react";
import { fazerLogin } from "../services/auth";

function Login({ aoEntrar, aoCriarConta }) {
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [erro, setErro] = useState("");
  const [carregando, setCarregando] = useState(false);

  async function entrar(evento) {
    evento.preventDefault();
    setErro("");
    setCarregando(true);

    try {
      const usuaria = await fazerLogin(email, senha);
      aoEntrar(usuaria);
    } catch (erro) {
      setErro("E-mail ou senha inválidos. Tente novamente.");
    } finally {
      setCarregando(false);
    }
  }

  return (
    <section className="login">
      <h2>Entrar na Maternidade em Rede</h2>

      <form onSubmit={entrar}>
        <input
          type="email"
          placeholder="Seu e-mail"
          value={email}
          onChange={(evento) => setEmail(evento.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Sua senha"
          value={senha}
          onChange={(evento) => setSenha(evento.target.value)}
          required
        />

        <button type="submit" disabled={carregando}>
          {carregando ? "Entrando..." : "Entrar"}
        </button>
      </form>

      {erro && <p>{erro}</p>}

      <p>
        Ainda não tem uma conta?
      </p>

      <button type="button" onClick={aoCriarConta}>
        Criar minha conta
      </button>
    </section>
  );
}

export default Login;
