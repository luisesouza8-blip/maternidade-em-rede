
package br.com.maternidadeemrede.service;

import br.com.maternidadeemrede.model.Curso;
import br.com.maternidadeemrede.model.Usuaria;
import br.com.maternidadeemrede.repository.CursoRepository;
import br.com.maternidadeemrede.repository.UsuariaRepository;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;
import java.util.Optional;

@Service
public class CursoService {

    private final CursoRepository repository;
    private final UsuariaRepository usuariaRepository;

    public CursoService(
            CursoRepository repository,
            UsuariaRepository usuariaRepository) {
        this.repository = repository;
        this.usuariaRepository = usuariaRepository;
    }

    private Usuaria buscarUsuaria(String email) {
        return usuariaRepository.findByEmail(email)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Usuária não encontrada."));
    }

    private Curso buscarCursoDaUsuaria(Long id, String email) {
    Curso curso = repository.findById(id)
            .orElseThrow(() -> new ResponseStatusException(
                    HttpStatus.NOT_FOUND,
                    "Curso não encontrado."));

    System.out.println("Curso encontrado: " + curso.getTitulo());
    System.out.println("Dona do curso: " +
            (curso.getUsuaria() == null ? "Sem dona" : curso.getUsuaria().getEmail()));
    System.out.println("Usuária da requisição: " + email);

    if (curso.getUsuaria() == null
            || !curso.getUsuaria().getEmail().equalsIgnoreCase(email)) {
        throw new ResponseStatusException(
                HttpStatus.FORBIDDEN,
                "Você não pode alterar este curso.");
    }

    return curso;
}
    public Curso cadastrar(Curso curso, String email) {
        Usuaria usuaria = buscarUsuaria(email);

        curso.setId(null);
        curso.setUsuaria(usuaria);

        return repository.save(curso);
    }

    public List<Curso> listarTodos() {
        return repository.findAll();
    }

    public Optional<Curso> buscarPorId(Long id) {
        return repository.findById(id);
    }

    public Curso atualizar(Long id, Curso dados, String email) {
        Curso curso = buscarCursoDaUsuaria(id, email);
        
        curso.setTitulo(dados.getTitulo());
        curso.setDescricao(dados.getDescricao());
        curso.setCategoria(dados.getCategoria());
        curso.setPlataforma(dados.getPlataforma());
        curso.setImagem(dados.getImagem());
        curso.setLink(dados.getLink());

        return repository.save(curso);
    }

    public void excluir(Long id, String email) {
        Curso curso = buscarCursoDaUsuaria(id, email);
        repository.delete(curso);
    }
}
