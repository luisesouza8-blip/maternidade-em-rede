
import { useState } from "react";
import api from "../../services/api";

function Cadastro({ aoVoltar }) {
  const [formulario, setFormulario] = useState({
    nome: "",
    email: "",
    senha: "",
    profissao: "",
    situacaoProfissional: "",
    cidade: ""
  });

  const [mensagem, setMensagem] = useState("");
  const [erro, setErro] = useState("");
  const [carregando, setCarregando] = useState(false);

  function atualizarCampo(evento) {
    setFormulario({
      ...formulario,
      [evento.target.name]: evento.target.value
    });
  }

  async function cadastrar(evento) {
    evento.preventDefault();
    setMensagem("");
    setErro("");
    setCarregando(true);

    try {
      await api.post("/usuarias", formulario);

      setMensagem("Cadastro realizado com sucesso! Agora você já pode entrar.");
      setFormulario({
        nome: "",
        email: "",
        senha: "",
        profissao: "",
        situacaoProfissional: "",
        cidade: ""
      });
    } catch (error) {
      setErro(
        error.response?.data?.message ||
        "Não foi possível realizar o cadastro. Verifique os dados e tente novamente."
      );
    } finally {
      setCarregando(false);
    }
  }

  return (
    <section className="cadastro">
      <h2>Crie sua conta</h2>
      <p>Faça parte da comunidade Maternidade em Rede!</p>

      <form onSubmit={cadastrar}>
        <input
          name="nome"
          placeholder="Nome completo"
          value={formulario.nome}
          onChange={atualizarCampo}
          required
        />

        <input
          type="email"
          name="email"
          placeholder="Seu e-mail"
          value={formulario.email}
          onChange={atualizarCampo}
          required
        />

        <input
          type="password"
          name="senha"
          placeholder="Crie uma senha"
          value={formulario.senha}
          onChange={atualizarCampo}
          required
        />

        <input
          name="profissao"
          placeholder="Sua profissão"
          value={formulario.profissao}
          onChange={atualizarCampo}
        />

        <select
          name="situacaoProfissional"
          value={formulario.situacaoProfissional}
          onChange={atualizarCampo}
        >
          <option value="">Situação profissional</option>
          <option value="Empregada">Empregada</option>
          <option value="Desempregada">Desempregada</option>
          <option value="Empreendedora">Empreendedora</option>
          <option value="Autônoma">Autônoma</option>
          <option value="Estudante">Estudante</option>
          <option value="Em busca do primeiro emprego">Em busca do primeiro emprego</option>
        </select>

        <input
          name="cidade"
          placeholder="Sua cidade"
          value={formulario.cidade}
          onChange={atualizarCampo}
        />

        <button type="submit" disabled={carregando}>
          {carregando ? "Cadastrando..." : "Criar minha conta"}
        </button>
      </form>

      {mensagem && <p>{mensagem}</p>}
      {erro && <p>{erro}</p>}

      <p>
        Já tem uma conta?{" "}
        <button type="button" onClick={aoVoltar}>
          Fazer login
        </button>
      </p>
    </section>
  );
}

export default Cadastro;
