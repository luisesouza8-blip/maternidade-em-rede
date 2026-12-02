
import { useEffect, useState } from "react";
import api from "../services/api";
import "./Perfil.css";

function Perfil({ usuaria, aoFechar, aoAtualizar }) {
  const [formulario, setFormulario] = useState({
    nome: "",
    email: "",
    profissao: "",
    situacaoProfissional: "",
    cidade: "",
    senha: ""
  });

  const [carregando, setCarregando] = useState(true);
  const [salvando, setSalvando] = useState(false);
  const [mensagem, setMensagem] = useState("");
  const [erro, setErro] = useState("");

  useEffect(() => {
    async function carregarPerfil() {
      try {
        const resposta = await api.get(`/usuarias/${usuaria.id}`);
        const dados = resposta.data;

        setFormulario({
          nome: dados.nome || "",
          email: dados.email || "",
          profissao: dados.profissao || "",
          situacaoProfissional: dados.situacaoProfissional || "",
          cidade: dados.cidade || "",
          senha: ""
        });
      } catch (error) {
        setErro("Não foi possível carregar seus dados.");
      } finally {
        setCarregando(false);
      }
    }

    carregarPerfil();
  }, [usuaria.id]);

  function atualizarCampo(evento) {
    const { name, value } = evento.target;

    setFormulario((anterior) => ({
      ...anterior,
      [name]: value
    }));
  }

  async function salvarPerfil(evento) {
    evento.preventDefault();
    setMensagem("");
    setErro("");
    setSalvando(true);

    try {
      const resposta = await api.put(`/usuarias/${usuaria.id}`, formulario);

      localStorage.setItem(
        "usuaria",
        JSON.stringify(resposta.data)
      );

      aoAtualizar(resposta.data);
      setMensagem("Perfil atualizado com sucesso! ♡");

      setFormulario((anterior) => ({
        ...anterior,
        senha: ""
      }));
    } catch (error) {
      setErro(
        error.response?.data?.message ||
        error.response?.data?.erro ||
        "Não foi possível atualizar seu perfil. Verifique os dados."
      );
    } finally {
      setSalvando(false);
    }
  }

  if (carregando) {
    return (
      <div className="perfil-modal" onClick={aoFechar}>
        <div className="perfil-conteudo" onClick={(e) => e.stopPropagation()}>
          <p>Carregando seu perfil...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="perfil-modal" onClick={aoFechar}>
      <section
        className="perfil-conteudo"
        role="dialog"
        aria-modal="true"
        aria-labelledby="titulo-perfil"
        onClick={(evento) => evento.stopPropagation()}
      >
        <button
          type="button"
          className="perfil-fechar"
          onClick={aoFechar}
          aria-label="Fechar"
        >
          ×
        </button>

        <span className="perfil-etiqueta">SEU ESPAÇO PESSOAL ♡</span>

        <h2 id="titulo-perfil">Meu perfil</h2>

        <p className="perfil-introducao">
          Mantenha suas informações atualizadas na nossa rede.
        </p>

        <form onSubmit={salvarPerfil}>
          <label>
            Nome completo
            <input
              name="nome"
              value={formulario.nome}
              onChange={atualizarCampo}
              required
              maxLength={120}
            />
          </label>

          <label>
            E-mail
            <input
              type="email"
              name="email"
              value={formulario.email}
              onChange={atualizarCampo}
              required
              maxLength={150}
            />
          </label>

          <label>
            Profissão
            <input
              name="profissao"
              placeholder="Sua profissão"
              value={formulario.profissao}
              onChange={atualizarCampo}
            />
          </label>

          <label>
            Situação profissional
            <select
              name="situacaoProfissional"
              value={formulario.situacaoProfissional}
              onChange={atualizarCampo}
            >
              <option value="">Selecione sua situação</option>
              <option value="Empregada">Empregada</option>
              <option value="Desempregada">Desempregada</option>
              <option value="Empreendedora">Empreendedora</option>
              <option value="Autônoma">Autônoma</option>
              <option value="Estudante">Estudante</option>
              <option value="Em busca do primeiro emprego">
                Em busca do primeiro emprego
              </option>
            </select>
          </label>

          <label>
            Cidade
            <input
              name="cidade"
              placeholder="Sua cidade"
              value={formulario.cidade}
              onChange={atualizarCampo}
            />
          </label>

          <label>
            Nova senha
            <input
              type="password"
              name="senha"
              placeholder="Deixe em branco para manter a atual"
              value={formulario.senha}
              onChange={atualizarCampo}
              autoComplete="new-password"
            />
          </label>

          <p className="perfil-aviso">
            A senha só será alterada se você preencher esse campo.
          </p>

          {mensagem && (
            <p className="perfil-mensagem">{mensagem}</p>
          )}

          {erro && (
            <p className="perfil-erro">{erro}</p>
          )}

          <div className="perfil-acoes">
            <button
              type="button"
              className="perfil-botao-cancelar"
              onClick={aoFechar}
            >
              Fechar
            </button>

            <button
              type="submit"
              className="perfil-botao-salvar"
              disabled={salvando}
            >
              {salvando ? "Salvando..." : "Salvar alterações"}
            </button>
          </div>
        </form>
      </section>
    </div>
  );
}

export default Perfil;
