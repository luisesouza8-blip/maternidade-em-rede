
package br.com.maternidadeemrede.service;

import br.com.maternidadeemrede.model.Usuaria;
import br.com.maternidadeemrede.repository.UsuariaRepository;

import org.springframework.security.access.AccessDeniedException;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class UsuariaService {

    private final UsuariaRepository repository;
    private final PasswordEncoder passwordEncoder;

    public UsuariaService(
            UsuariaRepository repository,
            PasswordEncoder passwordEncoder) {
        this.repository = repository;
        this.passwordEncoder = passwordEncoder;
    }

    public Usuaria cadastrar(Usuaria usuaria) {

        if (repository.existsByEmail(usuaria.getEmail())) {
            throw new RuntimeException("Este e-mail já está cadastrado.");
        }

        usuaria.setSenha(passwordEncoder.encode(usuaria.getSenha()));

        return repository.save(usuaria);
    }

    public List<Usuaria> listarTodas() {
        return repository.findAll();
    }

    public Optional<Usuaria> buscarPorId(Long id, String emailAutenticado) {

        Usuaria usuaria = buscarUsuariaAutenticada(emailAutenticado);

        if (!usuaria.getId().equals(id)) {
            throw new AccessDeniedException(
                "Você não tem permissão para acessar este perfil."
            );
        }

        return Optional.of(usuaria);
    }

    public Usuaria atualizar(
            Long id,
            Usuaria dados,
            String emailAutenticado) {

        Usuaria usuaria = buscarUsuariaAutenticada(emailAutenticado);

        if (!usuaria.getId().equals(id)) {
            throw new AccessDeniedException(
                "Você não tem permissão para atualizar este perfil."
            );
        }

        if (!usuaria.getEmail().equalsIgnoreCase(dados.getEmail())
                && repository.existsByEmail(dados.getEmail())) {
            throw new RuntimeException("Este e-mail já está cadastrado.");
        }

        usuaria.setNome(dados.getNome());
        usuaria.setEmail(dados.getEmail());
        usuaria.setProfissao(dados.getProfissao());
        usuaria.setSituacaoProfissional(dados.getSituacaoProfissional());
        usuaria.setCidade(dados.getCidade());

        if (dados.getSenha() != null && !dados.getSenha().isBlank()) {
            usuaria.setSenha(passwordEncoder.encode(dados.getSenha()));
        }

        return repository.save(usuaria);
    }

    public void excluir(Long id, String emailAutenticado) {

        Usuaria usuaria = buscarUsuariaAutenticada(emailAutenticado);

        if (!usuaria.getId().equals(id)) {
            throw new AccessDeniedException(
                "Você não tem permissão para excluir este perfil."
            );
        }

        repository.delete(usuaria);
    }

    private Usuaria buscarUsuariaAutenticada(String email) {

        return repository.findByEmail(email)
                .orElseThrow(() ->
                    new RuntimeException("Usuária autenticada não encontrada.")
                );
    }
}
