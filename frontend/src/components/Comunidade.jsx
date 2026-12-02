
import { useEffect, useState } from "react";
import api from "../services/api";
import "./Comunidade.css";

function Comentarios({ publicacaoId, usuariaAtual }) {
  const [comentarios, setComentarios] = useState([]);
  const [novoComentario, setNovoComentario] = useState("");
  const [carregando, setCarregando] = useState(true);
  const [enviando, setEnviando] = useState(false);
  const [erro, setErro] = useState("");

  async function carregarComentarios() {
    try {
      const resposta = await api.get(
        `/publicacoes/${publicacaoId}/comentarios`
      );
      setComentarios(resposta.data);
      setErro("");
    } catch (error) {
      setErro("Não foi possível carregar os comentários.");
    } finally {
      setCarregando(false);
    }
  }

  useEffect(() => {
    carregarComentarios();
  }, [publicacaoId]);

  async function comentar(evento) {
    evento.preventDefault();

    if (!novoComentario.trim()) return;

    setEnviando(true);
    setErro("");

    try {
      await api.post(
        `/publicacoes/${publicacaoId}/comentarios`,
        { conteudo: novoComentario }
      );

      setNovoComentario("");
      await carregarComentarios();
    } catch (error) {
      setErro("Não foi possível enviar seu comentário.");
    } finally {
      setEnviando(false);
    }
  }

  async function excluirComentario(comentarioId) {
    const confirmar = window.confirm(
      "Deseja realmente excluir este comentário?"
    );

    if (!confirmar) return;

    try {
      await api.delete(
        `/publicacoes/${publicacaoId}/comentarios/${comentarioId}`
      );

      await carregarComentarios();
    } catch (error) {
      setErro("Não foi possível excluir o comentário.");
    }
  }

  return (
    <div className="comentarios-container">
      <h4>Comentários ({comentarios.length})</h4>

      {carregando ? (
        <p>Carregando comentários...</p>
      ) : comentarios.length === 0 ? (
        <p className="comentarios-vazio">
          Ainda não há comentários. Seja a primeira a participar!
        </p>
      ) : (
        <div className="comentarios-lista">
          {comentarios.map((comentario) => (
            <div className="comentario-card" key={comentario.id}>
              <div className="comentario-cabecalho">
                <strong>{comentario.nomeAutora}</strong>

                {comentario.autoraId === usuariaAtual?.id && (
                  <button
                    type="button"
                    className="comentario-excluir"
                    onClick={() => excluirComentario(comentario.id)}
                  >
                    Excluir
                  </button>
                )}
              </div>

              <p>{comentario.conteudo}</p>

              <small>
                {comentario.dataComentario
                  ? new Date(comentario.dataComentario).toLocaleString("pt-BR")
                  : ""}
              </small>
            </div>
          ))}
        </div>
      )}

      <form className="comentario-formulario" onSubmit={comentar}>
        <input
          type="text"
          placeholder="Escreva um comentário..."
          value={novoComentario}
          onChange={(evento) => setNovoComentario(evento.target.value)}
          maxLength={1000}
        />

        <button
          type="submit"
          disabled={enviando || !novoComentario.trim()}
        >
          {enviando ? "Enviando..." : "Comentar"}
        </button>
      </form>

      {erro && <p className="comunidade-erro">{erro}</p>}
    </div>
  );
}

function Curtidas({ publicacaoId }) {
  const [totalCurtidas, setTotalCurtidas] = useState(0);
  const [curtiu, setCurtiu] = useState(false);
  const [carregando, setCarregando] = useState(true);
  const [processando, setProcessando] = useState(false);
  const [erro, setErro] = useState("");

  async function carregarCurtidas() {
    try {
      const resposta = await api.get(
        `/publicacoes/${publicacaoId}/curtidas`
      );

      setTotalCurtidas(resposta.data.totalCurtidas);
      setCurtiu(resposta.data.curtiu);
      setErro("");
    } catch (error) {
      setErro("Não foi possível carregar as curtidas.");
    } finally {
      setCarregando(false);
    }
  }

  useEffect(() => {
    carregarCurtidas();
  }, [publicacaoId]);

  async function alternarCurtida() {
    if (processando) return;

    setProcessando(true);
    setErro("");

    try {
      const resposta = curtiu
        ? await api.delete(`/publicacoes/${publicacaoId}/curtidas`)
        : await api.post(`/publicacoes/${publicacaoId}/curtidas`);

      setTotalCurtidas(resposta.data.totalCurtidas);
      setCurtiu(resposta.data.curtiu);
    } catch (error) {
      setErro("Não foi possível atualizar sua curtida.");
    } finally {
      setProcessando(false);
    }
  }

  return (
    <div className="curtidas-container">
      <button
        type="button"
        className={`curtida-botao ${curtiu ? "curtida-ativa" : ""}`}
        onClick={alternarCurtida}
        disabled={carregando || processando}
        aria-label={curtiu ? "Descurtir publicação" : "Curtir publicação"}
      >
        <span>{curtiu ? "❤️" : "♡"}</span>
        {carregando ? "Carregando..." : `${totalCurtidas} curtidas`}
      </button>

      {erro && <p className="comunidade-erro">{erro}</p>}
    </div>
  );
}

function Comunidade() {
  const [publicacoes, setPublicacoes] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState("");
  const [mensagem, setMensagem] = useState("");
  const [editandoId, setEditandoId] = useState(null);

  const [formulario, setFormulario] = useState({
    titulo: "",
    conteudo: "",
    categoria: "Experiências"
  });

  let usuariaAtual = null;

  try {
    usuariaAtual = JSON.parse(localStorage.getItem("usuaria"));
  } catch (error) {
    usuariaAtual = null;
  }

  async function carregarPublicacoes() {
    try {
      const resposta = await api.get("/publicacoes");
      setPublicacoes(resposta.data);
      setErro("");
    } catch (error) {
      setErro("Não foi possível carregar as publicações.");
    } finally {
      setCarregando(false);
    }
  }

  useEffect(() => {
    carregarPublicacoes();
  }, []);

  function atualizarCampo(evento) {
    setFormulario({
      ...formulario,
      [evento.target.name]: evento.target.value
    });
  }

  function limparFormulario() {
    setFormulario({
      titulo: "",
      conteudo: "",
      categoria: "Experiências"
    });
    setEditandoId(null);
  }

  async function publicar(evento) {
    evento.preventDefault();
    setMensagem("");
    setErro("");

    try {
      if (editandoId !== null) {
        await api.put(`/publicacoes/${editandoId}`, formulario);
        setMensagem("Publicação atualizada com sucesso!");
      } else {
        await api.post("/publicacoes", formulario);
        setMensagem("Sua publicação foi compartilhada!");
      }

      limparFormulario();
      await carregarPublicacoes();
    } catch (error) {
      setErro(
        editandoId !== null
          ? "Não foi possível atualizar a publicação."
          : "Não foi possível publicar. Faça login novamente e tente outra vez."
      );
    }
  }

  function iniciarEdicao(publicacao) {
    setFormulario({
      titulo: publicacao.titulo || "",
      conteudo: publicacao.conteudo || "",
      categoria: publicacao.categoria || "Experiências"
    });

    setEditandoId(publicacao.id);
    setMensagem("");
    setErro("");

    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function excluirPublicacao(publicacaoId) {
    const confirmar = window.confirm(
      "Deseja realmente excluir esta publicação? Essa ação não poderá ser desfeita."
    );

    if (!confirmar) return;

    setErro("");
    setMensagem("");

    try {
      await api.delete(`/publicacoes/${publicacaoId}`);

      setMensagem("Publicação excluída com sucesso!");

      if (editandoId === publicacaoId) {
        limparFormulario();
      }

      await carregarPublicacoes();
    } catch (error) {
      setErro(
        "Não foi possível excluir a publicação. Verifique se ela possui comentários ou curtidas vinculados."
      );
    }
  }

  return (
    <section className="comunidade-container">
      <div className="comunidade-cabecalho">
        <h2>Comunidade Maternidade em Rede</h2>

        <p>
          Um espaço de acolhimento, troca de experiências e apoio entre mães.
        </p>
      </div>

      <form className="comunidade-formulario" onSubmit={publicar}>
        <h3>
          {editandoId !== null
            ? "Editar publicação"
            : "Compartilhe sua história"}
        </h3>

        <input
          name="titulo"
          placeholder="Título da publicação"
          value={formulario.titulo}
          onChange={atualizarCampo}
          required
        />

        <textarea
          name="conteudo"
          placeholder="Escreva sua mensagem..."
          value={formulario.conteudo}
          onChange={atualizarCampo}
          required
        />

        <select
          name="categoria"
          value={formulario.categoria}
          onChange={atualizarCampo}
        >
          <option value="Experiências">Experiências</option>
          <option value="Maternidade">Maternidade</option>
          <option value="Carreira">Carreira</option>
          <option value="Empreendedorismo">Empreendedorismo</option>
          <option value="Apoio">Apoio entre mães</option>
        </select>

        <button type="submit">
          {editandoId !== null
            ? "Salvar alterações"
            : "Compartilhar publicação"}
        </button>

        {editandoId !== null && (
          <button
            type="button"
            onClick={limparFormulario}
          >
            Cancelar edição
          </button>
        )}
      </form>

      {mensagem && (
        <p className="comunidade-mensagem">{mensagem}</p>
      )}

      {erro && (
        <p className="comunidade-erro">{erro}</p>
      )}

      <div className="comunidade-listagem">
        <h3>Publicações das mães</h3>

        {carregando ? (
          <p>Carregando publicações...</p>
        ) : publicacoes.length === 0 ? (
          <p>Seja a primeira a compartilhar uma experiência!</p>
        ) : (
          <div className="comunidade-lista">
            {publicacoes.map((publicacao) => {
              const souAutora =
                Number(publicacao.autoraId ?? publicacao.usuariaId) ===
                Number(usuariaAtual?.id);

              return (
                <article
                  key={publicacao.id}
                  className="publicacao-card"
                >
                  <span className="publicacao-categoria">
                    {publicacao.categoria}
                  </span>

                  <h3>{publicacao.titulo}</h3>

                  <p className="publicacao-conteudo">
                    {publicacao.conteudo}
                  </p>

                  <div className="publicacao-rodape">
                    <strong>
                      Por: {publicacao.nomeAutora || "Autora não identificada"}
                    </strong>

                    <small>
                      {publicacao.dataPublicacao
                        ? new Date(publicacao.dataPublicacao).toLocaleString("pt-BR")
                        : ""}
                    </small>
                  </div>

                  {souAutora && (
                    <div className="publicacao-acoes">
                      <button
                        type="button"
                        onClick={() => iniciarEdicao(publicacao)}
                      >
                        Editar
                      </button>

                      <button
                        type="button"
                        onClick={() => excluirPublicacao(publicacao.id)}
                      >
                        Excluir
                      </button>
                    </div>
                  )}

                  <Curtidas publicacaoId={publicacao.id} />

                  <Comentarios
                    publicacaoId={publicacao.id}
                    usuariaAtual={usuariaAtual}
                  />
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}

export default Comunidade;
