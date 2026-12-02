
import { useState } from "react";
import "./App.css";

import Oportunidades from "./components/Oportunidades";
import Comunidade from "./components/Comunidade";
import Capacitacao from "./components/Capacitacao";
import Login from "./components/Login";
import Cadastro from "./components/cadastro/Cadastro";
import Perfil from "./components/Perfil";

import { fazerLogout } from "./services/auth";

function App() {
  const [usuaria, setUsuaria] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("usuaria")) || null;
    } catch {
      return null;
    }
  });

  const [mostrarLogin, setMostrarLogin] = useState(false);
  const [mostrarCadastro, setMostrarCadastro] = useState(false);
  const [mostrarPerfil, setMostrarPerfil] = useState(false);
  const [paginaAtual, setPaginaAtual] = useState("inicio");

  function navegar(pagina) {
    setPaginaAtual(pagina);
    setMostrarPerfil(false);

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  }

  function aoEntrar(dadosUsuaria) {
    setUsuaria(dadosUsuaria);
    setMostrarLogin(false);
    setMostrarCadastro(false);
    navegar("inicio");
  }

  function sair() {
    fazerLogout();
    setUsuaria(null);
    setMostrarLogin(false);
    setMostrarCadastro(false);
    setMostrarPerfil(false);
    navegar("inicio");
  }

  function abrirLogin() {
    setMostrarLogin(true);
    setMostrarCadastro(false);
  }

  function abrirCadastro() {
    setMostrarCadastro(true);
    setMostrarLogin(false);
  }

  function chamarCadastro(evento) {
    evento.preventDefault();
    evento.stopPropagation();
    abrirCadastro();
  }

  function fecharAcesso() {
    setMostrarLogin(false);
    setMostrarCadastro(false);
  }

  function irParaArea(pagina) {
    if (!usuaria) {
      abrirCadastro();
      return;
    }

    navegar(pagina);
  }

  return (
    <div className="app">

      {/* CABEÇALHO */}
      <header className="topo">
        <a
          href="#inicio"
          className="marca"
          onClick={(evento) => {
            evento.preventDefault();
            navegar("inicio");
          }}
        >
          <img
            src="/logo.png"
            alt="Maternidade em Rede"
            className="logo-principal"
          />
        </a>

        <nav>
          <a
            href="#inicio"
            onClick={(e) => {
              e.preventDefault();
              navegar("inicio");
            }}
          >
            Início
          </a>

          <a
            href="#comunidade"
            onClick={(e) => {
              e.preventDefault();
              irParaArea("comunidade");
            }}
          >
            Comunidade
          </a>

          <a
            href="#oportunidades"
            onClick={(e) => {
              e.preventDefault();
              irParaArea("oportunidades");
            }}
          >
            Oportunidades
          </a>

          <a
            href="#capacitacao"
            onClick={(e) => {
              e.preventDefault();
              irParaArea("capacitacao");
            }}
          >
            Capacitação
          </a>

          <a
            href="#sobre"
            onClick={(e) => {
              e.preventDefault();
              navegar("sobre");
            }}
          >
            Sobre nós
          </a>
        </nav>

        <div className="area-login">
          {usuaria ? (
            <>
              <span>Olá, {usuaria.nome}!</span>

              <button
                type="button"
                onClick={() => setMostrarPerfil(true)}
              >
                Meu perfil
              </button>

              <button type="button" onClick={sair}>
                Sair
              </button>
            </>
          ) : (
            <>
              <button type="button" onClick={abrirLogin}>
                Entrar
              </button>

              <button type="button" onClick={abrirCadastro}>
                Criar conta
              </button>
            </>
          )}
        </div>
      </header>

      {/* PERFIL */}
      {usuaria && mostrarPerfil && (
        <Perfil
          usuaria={usuaria}
          aoFechar={() => setMostrarPerfil(false)}
          aoAtualizar={(dadosAtualizados) => {
            setUsuaria(dadosAtualizados);
          }}
        />
      )}

      {/* LOGIN E CADASTRO */}
      {!usuaria && (mostrarLogin || mostrarCadastro) && (
        <div
          className="modal-acesso"
          onClick={(evento) => {
            if (evento.target === evento.currentTarget) {
              fecharAcesso();
            }
          }}
        >
          <div
            className="acesso"
            role="dialog"
            aria-modal="true"
            aria-label="Acesso à Maternidade em Rede"
          >
            <button
              type="button"
              className="acesso-fechar"
              onClick={fecharAcesso}
              aria-label="Fechar"
            >
              ×
            </button>

            <div className="acesso-abas">
              <button
                type="button"
                className={`aba ${mostrarLogin ? "ativa" : ""}`}
                onClick={abrirLogin}
              >
                Entrar
              </button>

              <button
                type="button"
                className={`aba ${mostrarCadastro ? "ativa" : ""}`}
                onClick={abrirCadastro}
              >
                Criar conta
              </button>
            </div>

            {mostrarLogin && (
              <Login
                aoEntrar={aoEntrar}
                aoCriarConta={abrirCadastro}
              />
            )}

            {mostrarCadastro && (
              <Cadastro aoVoltar={abrirLogin} />
            )}
          </div>
        </div>
      )}

      {/* PÁGINA INICIAL */}
      {paginaAtual === "inicio" && (
        <main>

          {usuaria && (
            <section className="painel-boas-vindas">
              <span className="sobre-etiqueta">
                SEU ESPAÇO NA NOSSA REDE
              </span>

              <h2>Seja bem-vinda, {usuaria.nome}! ♡</h2>

              <p>
                Que bom ter você aqui. Este é o seu espaço para
                compartilhar experiências, descobrir oportunidades
                e continuar construindo seus sonhos.
              </p>

              <div className="atalhos-painel">
                <a
                  href="#comunidade"
                  onClick={(e) => {
                    e.preventDefault();
                    navegar("comunidade");
                  }}
                >
                  ♡ Comunidade
                </a>

                <a
                  href="#oportunidades"
                  onClick={(e) => {
                    e.preventDefault();
                    navegar("oportunidades");
                  }}
                >
                  ✦ Oportunidades
                </a>

                <a
                  href="#capacitacao"
                  onClick={(e) => {
                    e.preventDefault();
                    navegar("capacitacao");
                  }}
                >
                  ✧ Capacitação
                </a>
              </div>
            </section>
          )}

          {/* DESTAQUE PRINCIPAL */}
          <section className="inicio inicio-vibrante" id="inicio">
            <div className="inicio-texto">
              <span className="subtitulo">
                ♡ ACOLHIMENTO • CONEXÃO • OPORTUNIDADES
              </span>

              <h1>
                Ser mãe faz parte da sua história.
                <span> Não precisa ser o limite dos seus sonhos.</span>
              </h1>

              <p>
                Um espaço feito para mães que querem compartilhar
                experiências, encontrar apoio, aprender, trabalhar
                e construir novos caminhos.
              </p>

              <div className="inicio-acoes">
                {!usuaria ? (
                  <button
                    type="button"
                    className="botao"
                    onClick={chamarCadastro}
                  >
                    Quero fazer parte ♡
                  </button>
                ) : (
                  <button
                    type="button"
                    className="botao"
                    onClick={() => navegar("comunidade")}
                  >
                    Encontrar minha comunidade ♡
                  </button>
                )}

                <button
                  type="button"
                  className="botao-secundario"
                  onClick={() => navegar("sobre")}
                >
                  Conheça nossa história
                </button>
              </div>

              <div className="inicio-frase">
                <span>♡</span>
                Juntas, somos mais fortes.
              </div>
            </div>

            <div className="inicio-destaque inicio-com-foto">
              <img
                className="foto-inicio"
                src="https://images.pexels.com/photos/6957653/pexels-photo-6957653.jpeg?auto=compress&dpr=1&h=750&w=1260"
                alt="Mãe trabalhando no computador ao lado de seu filho"
              />

              <div className="foto-legenda">
                <span>♡</span>
                <strong>Seus sonhos também merecem espaço.</strong>
                <p>Uma rede para acolher, aprender e crescer.</p>
              </div>

              <div className="selo-foto">
                Você não está sozinha! ♡
              </div>
            </div>
          </section>

          {/* FAIXA DE PROPÓSITO */}
          <section className="faixa-proposito">
            <p>
              <strong>Ser mãe.</strong> Ter sonhos. Construir caminhos.
              <span> Tudo isso pode caminhar junto.</span>
            </p>
          </section>

          {/* ÁREAS DA PLATAFORMA */}
          <section className="recursos recursos-vibrantes">
            <span className="sobre-etiqueta">
              UM ESPAÇO PARA VOCÊ
            </span>

            <h2>
              Aqui, você encontra caminhos para <span>florescer.</span>
            </h2>

            <p className="recursos-intro">
              Mais do que uma plataforma, uma rede para trocar,
              descobrir possibilidades e crescer junto com outras mulheres.
            </p>

            <div className="cards">

              {/* CARD COMUNIDADE */}
              <article className="card card-comunidade">
                <img
                  src="https://images.pexels.com/photos/7551658/pexels-photo-7551658.jpeg?auto=compress&dpr=1&w=800"
                  alt="Mulheres reunidas em uma conversa acolhedora"
                />

                <div className="card-conteudo">
                  <span className="card-selo">♡ CONEXÃO</span>
                  <h3>Comunidade</h3>
                  <p>
                    Compartilhe vivências, encontre acolhimento
                    e conheça mães que entendem sua jornada.
                  </p>

                  <button
                    type="button"
                    onClick={() => irParaArea("comunidade")}
                  >
                    Quero me conectar →
                  </button>
                </div>
              </article>

              {/* CARD OPORTUNIDADES */}
              <article className="card card-oportunidades">
                <img
                  src="https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&dpr=1&w=800"
                  alt="Mulheres trabalhando juntas em um ambiente profissional"
                />

                <div className="card-conteudo">
                  <span className="card-selo">✦ POSSIBILIDADES</span>
                  <h3>Oportunidades</h3>
                  <p>
                    Descubra caminhos profissionais, oportunidades
                    de trabalho e ideias para empreender.
                  </p>

                  <button
                    type="button"
                    onClick={() => irParaArea("oportunidades")}
                  >
                    Encontrar oportunidades →
                  </button>
                </div>
              </article>

              {/* CARD CAPACITAÇÃO */}
              <article className="card card-capacitacao">
                <img
                  src="https://images.pexels.com/photos/4145190/pexels-photo-4145190.jpeg?auto=compress&dpr=1&w=800"
                  alt="Mulher estudando e aprendendo com um computador"
                />

                <div className="card-conteudo">
                  <span className="card-selo">✧ DESENVOLVIMENTO</span>
                  <h3>Capacitação</h3>
                  <p>
                    Acesse cursos e conteúdos para desenvolver
                    habilidades e abrir novas portas.
                  </p>

                  <button
                    type="button"
                    onClick={() => irParaArea("capacitacao")}
                  >
                    Quero aprender →
                  </button>
                </div>
              </article>

            </div>
          </section>

          {/* MENSAGEM DE ACOLHIMENTO */}
          <section className="mensagem-acolhimento">
            <div className="mensagem-imagem">
              <img
                src="https://images.pexels.com/photos/3662667/pexels-photo-3662667.jpeg?auto=compress&dpr=1&w=900"
                alt="Mãe abraçando carinhosamente seu filho"
              />
            </div>

            <div className="mensagem-texto">
              <span className="sobre-etiqueta">
                NOSSA ESSÊNCIA
              </span>

              <h2>
                Você não precisa escolher entre cuidar e <span>sonhar.</span>
              </h2>

              <p>
                Acreditamos que toda mãe merece apoio para cuidar de si,
                desenvolver seus talentos e construir seu futuro.
                Cada história importa. Cada conquista merece ser celebrada.
              </p>

              {!usuaria && (
                <button
                  type="button"
                  className="botao"
                  onClick={chamarCadastro}
                >
                  Quero fazer parte ♡
                </button>
              )}
            </div>
          </section>

          {/* CONVITE FINAL */}
          {!usuaria && (
            <section className="convite-final">
              <span>♡</span>

              <h2>
                Seu próximo capítulo pode começar aqui.
              </h2>

              <p>
                Faça parte de uma rede de mães que compartilham apoio,
                conhecimento e oportunidades.
              </p>

              <button
                type="button"
                className="botao"
                onClick={chamarCadastro}
              >
                Criar minha conta gratuitamente
              </button>

              <small>Juntas, somos mais fortes. ♡</small>
            </section>
          )}

        </main>
      )}

      {/* SOBRE NÓS */}
      {paginaAtual === "sobre" && (
        <section className="sobre" id="sobre">
          <div className="sobre-imagem-container">
            <img
              src="/imagens/sobre-mae.png"
              alt="Mãe e filho"
              className="sobre-imagem"
            />
          </div>
        </section>
      )}

      {/* COMUNIDADE */}
      {paginaAtual === "comunidade" && (
        usuaria ? (
          <section id="comunidade">
            <Comunidade />
          </section>
        ) : (
          <section className="convite-login">
            <span>♡</span>

            <h2>Faça parte da nossa comunidade!</h2>

            <p>
              Entre ou crie sua conta para compartilhar experiências
              e trocar apoio com outras mães.
            </p>

            <button
              type="button"
              className="botao"
              onClick={abrirCadastro}
            >
              Criar minha conta
            </button>
          </section>
        )
      )}

      {/* OPORTUNIDADES */}
      {paginaAtual === "oportunidades" && (
        usuaria ? (
          <section id="oportunidades">
            <Oportunidades />
          </section>
        ) : (
          <section className="convite-login">
            <span>✦</span>

            <h2>Descubra novas oportunidades!</h2>

            <p>
              Crie sua conta para conhecer oportunidades de trabalho,
              renda e empreendedorismo.
            </p>

            <button
              type="button"
              className="botao"
              onClick={abrirCadastro}
            >
              Criar minha conta
            </button>
          </section>
        )
      )}

      {/* CAPACITAÇÃO */}
      {paginaAtual === "capacitacao" && (
        usuaria ? (
          <section id="capacitacao">
            <Capacitacao />
          </section>
        ) : (
          <section className="convite-login">
            <span>✧</span>

            <h2>Invista no seu desenvolvimento!</h2>

            <p>
              Entre na Maternidade em Rede para conhecer conteúdos,
              cursos e oportunidades de aprendizado.
            </p>

            <button
              type="button"
              className="botao"
              onClick={abrirCadastro}
            >
              Criar minha conta
            </button>
          </section>
        )
      )}

      {/* RODAPÉ */}
      <footer className="rodape">
        <div className="rodape-marca">
          <strong>Maternidade em Rede</strong>
          <span>Juntas, somos mais fortes. ♡</span>
        </div>

        <p>
          Uma rede de apoio que transforma histórias e abre caminhos.
        </p>

        <small>
          © 2026 Maternidade em Rede. Todos os direitos reservados.
        </small>
      </footer>

    </div>
  );
}

export default App;
