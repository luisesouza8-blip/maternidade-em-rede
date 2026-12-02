
package br.com.maternidadeemrede;

import br.com.maternidadeemrede.model.Curso;
import br.com.maternidadeemrede.repository.CursoRepository;

import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.util.List;

@Component
public class CursoInicializador implements CommandLineRunner {

    private final CursoRepository repository;

    public CursoInicializador(CursoRepository repository) {
        this.repository = repository;
    }

    @Override
    public void run(String... args) {

        List<Curso> cursosOficiais = List.of(
            criarCurso(
                "Informática e Excel",
                "Tecnologia",
                "Aprenda informática, ferramentas digitais e Excel para fortalecer seu currículo.",
                "Fundação Bradesco",
                "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=900",
                "https://www.ev.org.br/"
            ),

            criarCurso(
                "Comece a empreender",
                "Empreendedorismo",
                "Aprenda sobre planejamento, organização e como tirar sua ideia de negócio do papel.",
                "Sebrae",
                "https://images.unsplash.com/photo-1556761175-b413da4baf72?w=900",
                "https://sebrae.com.br/sites/PortalSebrae/cursosonline"
            ),

            criarCurso(
                "Gestão e administração",
                "Administração",
                "Amplie seus conhecimentos em gestão, organização e rotinas administrativas.",
                "Aprenda Mais - MEC",
                "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=900",
                "https://aprendamais.mec.gov.br/"
            ),

            criarCurso(
                "Liderança e carreira",
                "Desenvolvimento profissional",
                "Desenvolva habilidades de comunicação, liderança e trabalho em equipe.",
                "Escola Virtual de Governo",
                "https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=900",
                "https://www.escolavirtual.gov.br/catalogo"
            ),

            criarCurso(
                "Marketing e vendas",
                "Empreendedorismo",
                "Conheça estratégias para divulgar produtos, conquistar clientes e vender mais.",
                "Sebrae",
                "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=900",
                "https://sebrae.com.br/sites/PortalSebrae/cursosonline"
            ),

            criarCurso(
                "Tecnologia e novas habilidades",
                "Tecnologia",
                "Explore oportunidades de aprendizagem em tecnologia e competências digitais.",
                "Aprenda Mais - MEC",
                "https://images.unsplash.com/photo-1518770660439-4636190af475?w=900",
                "https://aprendamais.mec.gov.br/"
            )
        );

        for (Curso curso : cursosOficiais) {

            boolean jaExiste = repository.findAll()
                .stream()
                .anyMatch(c -> c.getTitulo().equalsIgnoreCase(
                    curso.getTitulo()
                ));

            if (!jaExiste) {
                repository.save(curso);
                System.out.println(
                    "Curso oficial cadastrado: " + curso.getTitulo()
                );
            }
        }
    }

    private Curso criarCurso(
            String titulo,
            String categoria,
            String descricao,
            String plataforma,
            String imagem,
            String link) {

        Curso curso = new Curso();

        curso.setTitulo(titulo);
        curso.setCategoria(categoria);
        curso.setDescricao(descricao);
        curso.setPlataforma(plataforma);
        curso.setImagem(imagem);
        curso.setLink(link);
        curso.setUsuaria(null);

        return curso;
    }
}
