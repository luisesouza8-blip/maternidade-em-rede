
import { useEffect, useState, useRef } from "react";
import api from "../services/api";
import maeEstudando from "../assets/mae-estudando.png";

export default function Capacitacao() {
  const [busca, setBusca] = useState("");
  const [categoriaAtiva, setCategoriaAtiva] = useState("Todos");

  const [cursos, setCursos] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState("");
  const [mensagem, setMensagem] = useState("");
  const [editandoId, setEditandoId] = useState(null);

  const formularioRef = useRef(null);

  const usuaria = JSON.parse(
    localStorage.getItem("usuaria") || "null"
  );

  const formularioInicial = {
    titulo: "",
    descricao: "",
    categoria: "Tecnologia",
    plataforma: "",
    imagem: "",
    link: ""
  };

  const [formulario, setFormulario] = useState(formularioInicial);

  const categorias = [
    "Todos",
    "Tecnologia",
    "Empreendedorismo",
    "Administração",
    "Desenvolvimento profissional"
  ];

  // CARREGAR CURSOS DO BANCO
  async function carregarCursos() {
    try {
      setCarregando(true);
      setErro("");

      const resposta = await api.get("/cursos");
      setCursos(resposta.data);
    } catch (error) {
      console.error("Erro ao carregar cursos:", error);
      setErro("Não foi possível carregar os cursos. Verifique sua conexão.");
    } finally {
      setCarregando(false);
    }
  }

  useEffect(() => {
    carregarCursos();
  }, []);

  // ATUALIZAR CAMPOS DO FORMULÁRIO
  function atualizarCampo(evento) {
    const { name, value } = evento.target;

    setFormulario((anterior) => ({
      ...anterior,
      [name]: value
    }));
  }

  // LIMPAR FORMULÁRIO
  function limparFormulario() {
    setFormulario(formularioInicial);
    setEditandoId(null);
  }

  // CADASTRAR OU ATUALIZAR CURSO
  async function cadastrarOuAtualizar(evento) {
    evento.preventDefault();

    try {
      setErro("");
      setMensagem("");

      if (editandoId) {
        await api.put(`/cursos/${editandoId}`, formulario);
        setMensagem("Curso atualizado com sucesso!");
      } else {
        await api.post("/cursos", formulario);
        setMensagem("Curso cadastrado com sucesso!");
      }

      limparFormulario();
      await carregarCursos();
    } catch (error) {
      console.error("Erro ao salvar curso:", error);

      setErro(
        error.response?.data?.message ||
        "Não foi possível salvar o curso. Tente novamente."
      );
    }
  }

  // PREPARAR EDIÇÃO
  function iniciarEdicao(curso) {
    setFormulario({
      titulo: curso.titulo || "",
      descricao: curso.descricao || "",
      categoria: curso.categoria || "Tecnologia",
      plataforma: curso.plataforma || "",
      imagem: curso.imagem || "",
      link: curso.link || ""
    });

    setEditandoId(curso.id);
    setMensagem("");
    setErro("");

    formularioRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "start"
    });
  }

  // EXCLUIR CURSO
  async function excluirCurso(id) {
    const confirmar = window.confirm(
      "Tem certeza de que deseja excluir este curso?"
    );

    if (!confirmar) return;

    try {
      setErro("");
      setMensagem("");

      await api.delete(`/cursos/${id}`);

      setMensagem("Curso excluído com sucesso!");
      await carregarCursos();
    } catch (error) {
      console.error("Erro ao excluir curso:", error);

      setErro(
        error.response?.data?.message ||
        "Não foi possível excluir o curso."
      );
    }
  }

  // IDENTIFICAR CURSOS OFICIAIS
  function cursoOficial(curso) {
    return curso.usuaria == null;
  }

  // VERIFICAR AUTORIA
  function souAutora(curso) {
    return (
      usuaria?.id != null &&
      curso.usuaria?.id != null &&
      Number(usuaria.id) === Number(curso.usuaria.id)
    );
  }

  // CORES DOS CARTÕES
  function obterCor(categoria, titulo) {
    const cores = {
      "Informática e Excel": "#7254c8",
      "Comece a empreender": "#f08a38",
      "Gestão e administração": "#269c91",
      "Liderança e carreira": "#df5790",
      "Marketing e vendas": "#e7a52c",
      "Tecnologia e novas habilidades": "#477bc7"
    };

    if (cores[titulo]) return cores[titulo];

    const coresCategoria = {
      Tecnologia: "#7254c8",
      Empreendedorismo: "#f08a38",
      Administração: "#269c91",
      "Desenvolvimento profissional": "#df5790"
    };

    return coresCategoria[categoria] || "#a83270";
  }

  // ÍCONES DOS CARTÕES
  function obterIcone(categoria) {
    const icones = {
      Tecnologia: "💻",
      Empreendedorismo: "🚀",
      Administração: "📊",
      "Desenvolvimento profissional": "🌷"
    };

    return icones[categoria] || "📚";
  }

  // FILTRAR CURSOS
  const cursosFiltrados = cursos.filter((curso) => {
    const correspondeCategoria =
      categoriaAtiva === "Todos" ||
      curso.categoria === categoriaAtiva;

    const termo = busca.toLowerCase();

    const correspondeBusca =
      (curso.titulo || "").toLowerCase().includes(termo) ||
      (curso.descricao || "").toLowerCase().includes(termo) ||
      (curso.plataforma || "").toLowerCase().includes(termo);

    return correspondeCategoria && correspondeBusca;
  });

  return (
    <main className="capacitacao-pagina">
      <style>{`
        .capacitacao-pagina {
          font-family: Arial, sans-serif;
          color: #493443;
          padding: 35px 5%;
          background: linear-gradient(180deg, #fff8fb 0%, #fff 100%);
          min-height: 100vh;
        }

        .capacitacao-banner {
          display: grid;
          grid-template-columns: 1.1fr 0.9fr;
          align-items: center;
          background: linear-gradient(120deg, #a83270, #713caa);
          border-radius: 26px;
          overflow: hidden;
          color: white;
          min-height: 320px;
          margin-bottom: 45px;
          box-shadow: 0 12px 30px #713caa25;
        }

        .capacitacao-banner-texto {
          padding: 42px;
        }

        .capacitacao-banner h1 {
          font-size: clamp(28px, 4vw, 43px);
          margin: 0 0 15px;
          line-height: 1.15;
        }

        .capacitacao-banner p {
          font-size: 16px;
          line-height: 1.7;
          max-width: 480px;
        }

        .capacitacao-banner img {
          width: 100%;
          height: 320px;
          object-fit: cover;
          object-position: center 35%;
        }

        .capacitacao-etiqueta {
          display: inline-block;
          background: #ffd65a;
          color: #60364e;
          font-weight: bold;
          padding: 9px 15px;
          border-radius: 30px;
          font-size: 12px;
          margin-bottom: 17px;
        }

        .capacitacao-introducao {
          margin-bottom: 22px;
        }

        .capacitacao-introducao h2 {
          font-size: 28px;
          margin-bottom: 8px;
          color: #713caa;
        }

        .capacitacao-introducao p {
          color: #806d7a;
          line-height: 1.6;
        }

        .capacitacao-formulario {
          background: white;
          border: 1px solid #f0e4ea;
          border-radius: 20px;
          padding: 25px;
          margin: 25px 0 35px;
          box-shadow: 0 5px 20px #69334a12;
        }

        .capacitacao-formulario h2 {
          color: #713caa;
          margin-top: 0;
        }

        .capacitacao-formulario p {
          color: #806d7a;
          line-height: 1.5;
        }

        .capacitacao-formulario-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 15px;
        }

        .capacitacao-campo {
          display: flex;
          flex-direction: column;
          gap: 7px;
          margin-bottom: 15px;
        }

        .capacitacao-campo label {
          color: #704b60;
          font-weight: bold;
          font-size: 13px;
        }

        .capacitacao-campo input,
        .capacitacao-campo select,
        .capacitacao-campo textarea {
          width: 100%;
          box-sizing: border-box;
          border: 1px solid #ead5e0;
          border-radius: 11px;
          padding: 12px;
          font-size: 14px;
          font-family: Arial, sans-serif;
          outline-color: #c34b83;
          background: white;
        }

        .capacitacao-campo textarea {
          min-height: 95px;
          resize: vertical;
        }

        .capacitacao-acoes-formulario {
          display: flex;
          flex-wrap: wrap;
          gap: 10px;
        }

        .capacitacao-acao {
          border: none;
          border-radius: 10px;
          padding: 11px 17px;
          cursor: pointer;
          font-weight: bold;
          background: #a83270;
          color: white;
        }

        .capacitacao-acao:hover {
          background: #78244f;
        }

        .capacitacao-acao.secundaria {
          background: #eee5eb;
          color: #704b60;
        }

        .capacitacao-mensagem {
          padding: 13px;
          border-radius: 10px;
          margin: 15px 0;
          line-height: 1.5;
          background: #e9f8ee;
          color: #27633b;
        }

        .capacitacao-erro {
          padding: 13px;
          border-radius: 10px;
          margin: 15px 0;
          line-height: 1.5;
          background: #fff0f0;
          color: #a12d42;
        }

        .capacitacao-busca {
          width: 100%;
          max-width: 550px;
          padding: 15px 18px;
          border: 1px solid #ead5e0;
          border-radius: 14px;
          font-size: 15px;
          outline-color: #c34b83;
          margin: 10px 0 22px;
          box-sizing: border-box;
          background: white;
          box-shadow: 0 4px 14px #69334a0b;
        }

        .capacitacao-categorias {
          display: flex;
          flex-wrap: wrap;
          gap: 10px;
          margin-bottom: 30px;
        }

        .capacitacao-categorias button {
          border: 1px solid #ead5e0;
          border-radius: 30px;
          background: white;
          color: #704b60;
          padding: 11px 17px;
          cursor: pointer;
          font-weight: 600;
          transition: .2s;
        }

        .capacitacao-categorias button:hover {
          border-color: #a83270;
          color: #a83270;
          transform: translateY(-2px);
        }

        .capacitacao-categorias button.ativa {
          background: #a83270;
          color: white;
          border-color: #a83270;
          box-shadow: 0 5px 13px #a8327030;
        }

        .capacitacao-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 25px;
        }

        .capacitacao-card {
          background: white;
          border-radius: 20px;
          overflow: hidden;
          box-shadow: 0 5px 20px #69334a12;
          border: 1px solid #f0e4ea;
          transition: transform .25s, box-shadow .25s;
          display: flex;
          flex-direction: column;
          min-width: 0;
        }

        .capacitacao-card:hover {
          transform: translateY(-7px);
          box-shadow: 0 14px 30px #69334a20;
        }

        .capacitacao-card-faixa {
          height: 7px;
          width: 100%;
        }

        .capacitacao-card-imagem {
          position: relative;
          overflow: hidden;
        }

        .capacitacao-card img {
          display: block;
          width: 100%;
          height: 195px;
          object-fit: cover;
          transition: transform .35s;
        }

        .capacitacao-card:hover img {
          transform: scale(1.04);
        }

        .capacitacao-card-icone {
          position: absolute;
          right: 16px;
          bottom: -20px;
          width: 48px;
          height: 48px;
          border-radius: 15px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 23px;
          background: white;
          box-shadow: 0 4px 13px #00000018;
        }

        .capacitacao-card-conteudo {
          padding: 23px;
          display: flex;
          flex-direction: column;
          flex: 1;
        }

        .capacitacao-card-categoria {
          display: inline-block;
          align-self: flex-start;
          padding: 7px 11px;
          border-radius: 20px;
          color: white;
          font-size: 11px;
          font-weight: bold;
          margin-bottom: 14px;
        }

        .capacitacao-selo {
          display: inline-block;
          align-self: flex-start;
          font-size: 11px;
          font-weight: bold;
          color: #27633b;
          background: #e9f8ee;
          border-radius: 20px;
          padding: 6px 10px;
          margin-bottom: 12px;
        }

        .capacitacao-card h3 {
          font-size: 20px;
          margin: 0 0 11px;
          color: #493443;
          line-height: 1.3;
        }

        .capacitacao-card p {
          color: #806d7a;
          line-height: 1.6;
          font-size: 14px;
          margin: 0 0 15px;
          min-height: 67px;
        }

        .capacitacao-plataforma {
          font-size: 12px;
          color: #8b7182;
          margin: auto 0 18px;
          padding-top: 15px;
          border-top: 1px solid #f3e8ee;
          line-height: 1.7;
        }

        .capacitacao-plataforma strong {
          color: #704b60;
        }

        .capacitacao-botao {
          display: block;
          text-align: center;
          text-decoration: none;
          background: #a83270;
          color: white;
          border-radius: 12px;
          padding: 13px;
          font-weight: bold;
          transition: .2s;
          box-shadow: 0 4px 12px #a8327020;
        }

        .capacitacao-botao:hover {
          background: #78244f;
          transform: translateY(-2px);
        }

        .capacitacao-acoes-card {
          display: flex;
          gap: 8px;
          margin-top: 12px;
        }

        .capacitacao-acoes-card button {
          flex: 1;
          border: 1px solid #ead5e0;
          border-radius: 9px;
          background: white;
          color: #704b60;
          padding: 9px;
          font-weight: bold;
          cursor: pointer;
        }

        .capacitacao-acoes-card button:hover {
          background: #fff0f6;
          border-color: #a83270;
        }

        .capacitacao-aviso {
          margin-top: 35px;
          padding: 20px;
          border-radius: 15px;
          background: #fff0d7;
          color: #795627;
          line-height: 1.7;
          font-size: 13px;
        }

        .capacitacao-vazio {
          background: white;
          border-radius: 15px;
          padding: 35px;
          text-align: center;
          color: #806d7a;
          border: 1px solid #f0e4ea;
        }

        @media (max-width: 1000px) {
          .capacitacao-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }

        @media (max-width: 650px) {
          .capacitacao-pagina {
            padding: 20px 4%;
          }

          .capacitacao-banner {
            grid-template-columns: 1fr;
          }

          .capacitacao-banner-texto {
            padding: 27px;
          }

          .capacitacao-banner img {
            height: 230px;
          }

          .capacitacao-grid {
            grid-template-columns: 1fr;
            gap: 20px;
          }

          .capacitacao-card img {
            height: 210px;
          }

          .capacitacao-card p {
            min-height: auto;
          }

          .capacitacao-introducao h2 {
            font-size: 24px;
          }

          .capacitacao-formulario-grid {
            grid-template-columns: 1fr;
            gap: 0;
          }
        }
      `}</style>

      {/* BANNER */}
      <section className="capacitacao-banner">
        <div className="capacitacao-banner-texto">
          <span className="capacitacao-etiqueta">
            APRENDA • CRESÇA • CONQUISTE
          </span>

          <h1>Seu próximo passo começa com conhecimento!</h1>

          <p>
            Descubra cursos gratuitos, desenvolva novas habilidades
            e abra portas para novas oportunidades profissionais.
            Seu futuro também merece investimento!
          </p>
        </div>

        <img
          src={maeEstudando}
          alt="Mãe estudando e trabalhando com seus filhos"
        />
      </section>

      {/* INTRODUÇÃO */}
      <section className="capacitacao-introducao">
        <h2>Conhecimento que transforma vidas ✨</h2>
        <p>
          Encontre capacitações para sua carreira, seu negócio
          ou para começar uma nova jornada.
        </p>
      </section>

      {/* FORMULÁRIO DE CADASTRO E EDIÇÃO */}
      <section className="capacitacao-formulario" ref={formularioRef}>
        <h2>
          {editandoId ? "Editar curso ✏️" : "Compartilhe uma capacitação 📚"}
        </h2>

        <p>
          Encontrou um curso interessante? Compartilhe com outras mães
          da comunidade.
        </p>

        <form onSubmit={cadastrarOuAtualizar}>
          <div className="capacitacao-formulario-grid">
            <div className="capacitacao-campo">
              <label htmlFor="titulo">Nome do curso *</label>
              <input
                id="titulo"
                name="titulo"
                value={formulario.titulo}
                onChange={atualizarCampo}
                placeholder="Ex.: Curso de Excel"
                required
                maxLength={150}
              />
            </div>

            <div className="capacitacao-campo">
              <label htmlFor="categoria">Categoria *</label>
              <select
                id="categoria"
                name="categoria"
                value={formulario.categoria}
                onChange={atualizarCampo}
                required
              >
                {categorias
                  .filter((categoria) => categoria !== "Todos")
                  .map((categoria) => (
                    <option key={categoria} value={categoria}>
                      {categoria}
                    </option>
                  ))}
              </select>
            </div>

            <div className="capacitacao-campo">
              <label htmlFor="plataforma">Instituição ou plataforma *</label>
              <input
                id="plataforma"
                name="plataforma"
                value={formulario.plataforma}
                onChange={atualizarCampo}
                placeholder="Ex.: Fundação Bradesco"
                required
                maxLength={120}
              />
            </div>

            <div className="capacitacao-campo">
              <label htmlFor="link">Link do curso *</label>
              <input
                id="link"
                name="link"
                type="url"
                value={formulario.link}
                onChange={atualizarCampo}
                placeholder="https://..."
                required
                maxLength={500}
              />
            </div>
          </div>

          <div className="capacitacao-campo">
            <label htmlFor="descricao">Descrição *</label>
            <textarea
              id="descricao"
              name="descricao"
              value={formulario.descricao}
              onChange={atualizarCampo}
              placeholder="Explique o que será aprendido no curso."
              required
            />
          </div>

          <div className="capacitacao-campo">
            <label htmlFor="imagem">Link da imagem (opcional)</label>
            <input
              id="imagem"
              name="imagem"
              type="url"
              value={formulario.imagem}
              onChange={atualizarCampo}
              placeholder="https://..."
              maxLength={500}
            />
          </div>

          <div className="capacitacao-acoes-formulario">
            <button className="capacitacao-acao" type="submit">
              {editandoId ? "Salvar alterações" : "Cadastrar curso"}
            </button>

            {editandoId && (
              <button
                className="capacitacao-acao secundaria"
                type="button"
                onClick={limparFormulario}
              >
                Cancelar edição
              </button>
            )}
          </div>
        </form>
      </section>

      {mensagem && (
        <div className="capacitacao-mensagem">
          {mensagem}
        </div>
      )}

      {erro && (
        <div className="capacitacao-erro">
          {erro}
        </div>
      )}

      {/* BUSCA */}
      <input
        className="capacitacao-busca"
        type="search"
        placeholder="🔎 Buscar curso ou instituição..."
        value={busca}
        onChange={(e) => setBusca(e.target.value)}
      />

      {/* CATEGORIAS */}
      <div className="capacitacao-categorias">
        {categorias.map((categoria) => (
          <button
            key={categoria}
            className={categoriaAtiva === categoria ? "ativa" : ""}
            onClick={() => setCategoriaAtiva(categoria)}
          >
            {categoria}
          </button>
        ))}
      </div>

      {/* LISTAGEM */}
      {carregando ? (
        <div className="capacitacao-vazio">
          Carregando cursos...
        </div>
      ) : (
        <>
          <section className="capacitacao-grid">
            {cursosFiltrados.map((curso) => {
              const cor = obterCor(curso.categoria, curso.titulo);
              const icone = obterIcone(curso.categoria);

              return (
                <article className="capacitacao-card" key={curso.id}>
                  <div
                    className="capacitacao-card-faixa"
                    style={{ backgroundColor: cor }}
                  />

                  <div className="capacitacao-card-imagem">
                    <img
                      src={
                        curso.imagem ||
                        "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=900"
                      }
                      alt={curso.titulo}
                      loading="lazy"
                      onError={(e) => {
                        e.currentTarget.onerror = null;
                        e.currentTarget.src =
                          "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=900";
                      }}
                    />

                    <span className="capacitacao-card-icone">
                      {icone}
                    </span>
                  </div>

                  <div className="capacitacao-card-conteudo">
                    {cursoOficial(curso) ? (
                      <span className="capacitacao-selo">
                        ✓ Curso oficial
                      </span>
                    ) : (
                      <span className="capacitacao-selo">
                        Compartilhado pela comunidade
                      </span>
                    )}

                    <span
                      className="capacitacao-card-categoria"
                      style={{ backgroundColor: cor }}
                    >
                      {curso.categoria}
                    </span>

                    <h3>{curso.titulo}</h3>

                    <p>{curso.descricao}</p>

                    <div className="capacitacao-plataforma">
                      Plataforma: <strong>{curso.plataforma}</strong>
                      <br />
                      Consulte a disponibilidade e as condições do certificado.
                    </div>

                    <a
                      className="capacitacao-botao"
                      href={curso.link}
                      target="_blank"
                      rel="noreferrer"
                    >
                      Acessar curso ↗
                    </a>

                    {souAutora(curso) && (
                      <div className="capacitacao-acoes-card">
                        <button
                          type="button"
                          onClick={() => iniciarEdicao(curso)}
                        >
                          ✏️ Editar
                        </button>

                        <button
                          type="button"
                          onClick={() => excluirCurso(curso.id)}
                        >
                          🗑️ Excluir
                        </button>
                      </div>
                    )}
                  </div>
                </article>
              );
            })}
          </section>

          {cursosFiltrados.length === 0 && (
            <div className="capacitacao-vazio">
              Não encontramos cursos com esse termo. Tente outra busca.
            </div>
          )}
        </>
      )}

      {/* AVISO */}
      <div className="capacitacao-aviso">
        💡 <strong>Importante:</strong> os cursos são oferecidos por
        instituições externas. Consulte o site oficial para verificar
        gratuidade, inscrições, disponibilidade e emissão de certificado.
      </div>
    </main>
  );
}
