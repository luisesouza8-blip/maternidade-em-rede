package br.com.maternidadeemrede.service;

import br.com.maternidadeemrede.model.Oportunidade;
import br.com.maternidadeemrede.model.Usuaria;
import br.com.maternidadeemrede.repository.OportunidadeRepository;
import br.com.maternidadeemrede.repository.UsuariaRepository;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;
import java.util.Optional;

@Service
public class OportunidadeService {

    private final OportunidadeRepository repository;
    private final UsuariaRepository usuariaRepository;

    public OportunidadeService(
            OportunidadeRepository repository,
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

    private Oportunidade buscarOportunidadeDaUsuaria(
            Long id, String email) {

        Oportunidade oportunidade = repository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Oportunidade não encontrada."));

        if (oportunidade.getUsuaria() == null
                || !oportunidade.getUsuaria().getEmail().equals(email)) {
            throw new ResponseStatusException(
                    HttpStatus.FORBIDDEN,
                    "Você não pode alterar esta oportunidade.");
        }

        return oportunidade;
    }

    public Oportunidade cadastrar(
            Oportunidade oportunidade, String email) {

        Usuaria usuaria = buscarUsuaria(email);

        oportunidade.setId(null);
        oportunidade.setUsuaria(usuaria);

        return repository.save(oportunidade);
    }

    public List<Oportunidade> listarTodas() {
        return repository.findAll();
    }

    public Optional<Oportunidade> buscarPorId(Long id) {
        return repository.findById(id);
    }

    public Oportunidade atualizar(
            Long id, Oportunidade dados, String email) {

        Oportunidade oportunidade =
                buscarOportunidadeDaUsuaria(id, email);

        oportunidade.setTitulo(dados.getTitulo());
        oportunidade.setDescricao(dados.getDescricao());
        oportunidade.setCategoria(dados.getCategoria());
        oportunidade.setEmpresa(dados.getEmpresa());
        oportunidade.setModalidade(dados.getModalidade());
        oportunidade.setLinkInscricao(dados.getLinkInscricao());

        return repository.save(oportunidade);
    }

    public void excluir(Long id, String email) {
        Oportunidade oportunidade =
                buscarOportunidadeDaUsuaria(id, email);

        repository.delete(oportunidade);
    }
}