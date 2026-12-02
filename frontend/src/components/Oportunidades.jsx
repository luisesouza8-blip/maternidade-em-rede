
import { useEffect, useState, useRef } from "react";
import api from "../services/api";
import "./Oportunidades.css";

function Oportunidades() {
  const [oportunidades, setOportunidades] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState("");
  const [editandoId, setEditandoId] = useState(null);

  const formularioRef = useRef(null);

  const usuaria = JSON.parse(localStorage.getItem("usuaria") || "null");

  const formularioInicial = {
    titulo: "",
    descricao: "",
    categoria: "Emprego",
    empresa: "",
    modalidade: "Remoto",
    linkInscricao: ""
  };

  const [formulario, setFormulario] = useState(formularioInicial);

  function obterImagem(categoria) {
    if (categoria === "Capacitação") {
      return "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=900";
    }

    if (categoria === "Empreendedorismo") {
      return "https://images.unsplash.com/photo-1556761175-b413da4baf72?w=900";
    }

    return "https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=900";
  }

  function carregarOportunidades() {
    api.get("/oportunidades")
      .then((resposta) => {
        setOportunidades(resposta.data);
        setErro("");
      })
      .catch(() => {
        setErro("Não foi possível carregar as oportunidades.");
      })
      .finally(() => {
        setCarregando(false);
      });
  }

  useEffect(() => {
    carregarOportunidades();
  }, []);

  function atualizarCampo(evento) {
    const { name, value } = evento.target;

    setFormulario((anterior) => ({
      ...anterior,
      [name]: value
    }));
  }

  function cadastrarOuAtualizar(evento) {
    evento.preventDefault();
    setErro("");

    const requisicao = editandoId
      ? api.put(`/oportunidades/${editandoId}`, formulario)
      : api.post("/oportunidades", formulario);

    requisicao
      .then(() => {
        setFormulario(formularioInicial);
        setEditandoId(null);
        setCarregando(true);
        carregarOportunidades();
      })
      .catch((erro) => {
        console.error("Erro ao salvar oportunidade:", erro);
        setErro(
          erro.response?.data?.message ||
          "Não foi possível salvar a oportunidade."
        );
      });
  }

  function iniciarEdicao(oportunidade) {
    setFormulario({
      titulo: oportunidade.titulo || "",
      descricao: oportunidade.descricao || "",
      categoria: oportunidade.categoria || "Emprego",
      empresa: oportunidade.empresa || "",
      modalidade: oportunidade.modalidade || "Remoto",
      linkInscricao: oportunidade.linkInscricao || ""
    });

    setEditandoId(oportunidade.id);
    setErro("");

    setTimeout(() => {
      formularioRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });
    }, 100);
  }

  function cancelarEdicao() {
    setFormulario(formularioInicial);
    setEditandoId(null);
    setErro("");
  }

  function excluirOportunidade(id) {
    const confirmar = window.confirm(
      "Tem certeza de que deseja excluir esta oportunidade?"
    );

    if (!confirmar) return;

    api.delete(`/oportunidades/${id}`)
      .then(() => {
        setOportunidades((anteriores) =>
          anteriores.filter((item) => item.id !== id)
        );

        if (editandoId === id) {
          cancelarEdicao();
        }

        setErro("");
      })
      .catch((erro) => {
        console.error("Erro ao excluir oportunidade:", erro);
        setErro(
          erro.response?.data?.message ||
          "Não foi possível excluir a oportunidade."
        );
      });
  }

  return (
    <section className="oportunidades-container">

      <div className="oportunidades-cabecalho">
        <span className="oportunidades-etiqueta">
          SEU FUTURO COMEÇA AQUI
        </span>

        <h2>
          Oportunidades para <span>crescer e conquistar</span>
        </h2>

        <p>
          Descubra caminhos profissionais, cursos e possibilidades
          para construir sua independência.
        </p>
      </div>

      <div className="oportunidades-painel-formulario" ref={formularioRef}>

        <div className="oportunidades-titulo-formulario">
          <span className="oportunidades-icone-formulario">✦</span>

          <div>
            <h3>
              {editandoId
                ? "Editar oportunidade"
                : "Compartilhe uma oportunidade"}
            </h3>

            <p>
              Ajude outras mulheres a encontrarem novos caminhos.
            </p>
          </div>
        </div>

        <form
          className="oportunidades-formulario"
          onSubmit={cadastrarOuAtualizar}
        >
          <input
            name="titulo"
            placeholder="Título da oportunidade"
            value={formulario.titulo}
            onChange={atualizarCampo}
            required
          />

          <textarea
            name="descricao"
            placeholder="Conte os detalhes da oportunidade..."
            value={formulario.descricao}
            onChange={atualizarCampo}
            required
          />

          <input
            name="empresa"
            placeholder="Nome da empresa ou instituição"
            value={formulario.empresa}
            onChange={atualizarCampo}
          />

          <div className="oportunidades-campos-duplos">
            <select
              name="categoria"
              value={formulario.categoria}
              onChange={atualizarCampo}
            >
              <option value="Emprego">Emprego</option>
              <option value="Capacitação">Capacitação</option>
              <option value="Empreendedorismo">Empreendedorismo</option>
            </select>

            <select
              name="modalidade"
              value={formulario.modalidade}
              onChange={atualizarCampo}
            >
              <option value="Remoto">Remoto</option>
              <option value="Presencial">Presencial</option>
              <option value="Híbrido">Híbrido</option>
            </select>
          </div>

          <input
            name="linkInscricao"
            placeholder="Link para inscrição ou mais informações"
            value={formulario.linkInscricao}
            onChange={atualizarCampo}
          />

          <div className="oportunidades-botoes-formulario">
            <button type="submit" className="oportunidades-botao-publicar">
              {editandoId
                ? "Salvar alterações"
                : "Publicar oportunidade"}
            </button>

            {editandoId && (
              <button
                type="button"
                className="oportunidades-botao-cancelar"
                onClick={cancelarEdicao}
              >
                Cancelar edição
              </button>
            )}
          </div>
        </form>
      </div>

      {erro && (
        <p className="oportunidades-erro">{erro}</p>
      )}

      <div className="oportunidades-lista-cabecalho">
        <div>
          <span className="oportunidades-etiqueta">
            DESCUBRA POSSIBILIDADES
          </span>

          <h3>Oportunidades disponíveis</h3>
        </div>

        <span className="oportunidades-contador">
          {oportunidades.length} oportunidade(s)
        </span>
      </div>

      {carregando ? (
        <p className="oportunidades-mensagem">
          Carregando oportunidades...
        </p>
      ) : oportunidades.length === 0 ? (
        <p className="oportunidades-mensagem">
          Nenhuma oportunidade cadastrada no momento.
        </p>
      ) : (
        <div className="oportunidades-lista">

          {oportunidades.map((oportunidade) => {
            const souAutora =
              usuaria?.id != null &&
              oportunidade.usuaria?.id != null &&
              Number(usuaria.id) === Number(oportunidade.usuaria.id);

            return (
              <article
                className="oportunidade-card"
                key={oportunidade.id}
              >

                <div className="oportunidade-imagem-container">
                  <img
                    className="oportunidade-imagem"
                    src={obterImagem(oportunidade.categoria)}
                    alt={`Imagem ilustrativa de ${oportunidade.categoria || "oportunidade"}`}
                    loading="lazy"
                  />

                  <span className="oportunidade-categoria">
                    {oportunidade.categoria}
                  </span>
                </div>

                <div className="oportunidade-conteudo">

                  <h3>{oportunidade.titulo}</h3>

                  <p className="oportunidade-descricao">
                    {oportunidade.descricao}
                  </p>

                  <div className="oportunidade-informacoes">

                    <p>
                      <strong>Empresa:</strong>{" "}
                      {oportunidade.empresa || "Não informada"}
                    </p>

                    <p>
                      <strong>Modalidade:</strong>{" "}
                      {oportunidade.modalidade}
                    </p>

                    <p>
                      <strong>Publicado por:</strong>{" "}
                      {oportunidade.usuaria?.nome ||
                        "Autoria não identificada"}
                    </p>

                  </div>

                  <div className="oportunidade-rodape">

                    {oportunidade.linkInscricao && (
                      <a
                        className="oportunidade-botao-saiba-mais"
                        href={oportunidade.linkInscricao}
                        target="_blank"
                        rel="noreferrer"
                      >
                        Saiba mais →
                      </a>
                    )}

                    {souAutora && (
                      <div className="oportunidade-acoes">

                        <button
                          type="button"
                          onClick={() => iniciarEdicao(oportunidade)}
                        >
                          Editar
                        </button>

                        <button
                          type="button"
                          onClick={() => excluirOportunidade(oportunidade.id)}
                        >
                          Excluir
                        </button>

                      </div>
                    )}

                  </div>
                </div>
              </article>
            );
          })}

        </div>
      )}

    </section>
  );
}

export default Oportunidades;
