package br.com.maternidadeemrede.service;

import br.com.maternidadeemrede.dto.PublicacaoResponse;
import br.com.maternidadeemrede.model.Publicacao;
import br.com.maternidadeemrede.model.Usuaria;
import br.com.maternidadeemrede.repository.PublicacaoRepository;
import br.com.maternidadeemrede.repository.UsuariaRepository;
import br.com.maternidadeemrede.repository.ComentarioRepository;
import br.com.maternidadeemrede.repository.CurtidaRepository;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@Service
public class PublicacaoService {

    private final PublicacaoRepository repository;
    private final UsuariaRepository usuariaRepository;
    private final ComentarioRepository comentarioRepository;
    private final CurtidaRepository curtidaRepository;

    public PublicacaoService(
            PublicacaoRepository repository,
            UsuariaRepository usuariaRepository,
            ComentarioRepository comentarioRepository,
            CurtidaRepository curtidaRepository) {
        this.repository = repository;
        this.usuariaRepository = usuariaRepository;
        this.comentarioRepository = comentarioRepository;
        this.curtidaRepository = curtidaRepository;
    }

    private Usuaria buscarUsuaria(String email) {
        return usuariaRepository.findByEmail(email)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Usuária não encontrada."));
    }

    private Publicacao buscarPublicacaoDaUsuaria(Long id, String email) {
        Publicacao publicacao = repository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Publicação não encontrada."));

        if (!publicacao.getUsuaria().getEmail().equals(email)) {
            throw new ResponseStatusException(
                    HttpStatus.FORBIDDEN,
                    "Você não pode alterar esta publicação.");
        }

        return publicacao;
    }

    public PublicacaoResponse cadastrar(Publicacao publicacao, String email) {
        Usuaria usuaria = buscarUsuaria(email);
        publicacao.setId(null);
        publicacao.setUsuaria(usuaria);
        return PublicacaoResponse.from(repository.save(publicacao));
    }

    public List<PublicacaoResponse> listarTodas() {
        return repository.findAll()
                .stream()
                .map(PublicacaoResponse::from)
                .toList();
    }

    public PublicacaoResponse buscarPorId(Long id) {
        Publicacao publicacao = repository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Publicação não encontrada."));
        return PublicacaoResponse.from(publicacao);
    }

    public PublicacaoResponse atualizar(
            Long id, Publicacao dados, String email) {

        Publicacao publicacao = buscarPublicacaoDaUsuaria(id, email);
        publicacao.setTitulo(dados.getTitulo());
        publicacao.setConteudo(dados.getConteudo());
        publicacao.setCategoria(dados.getCategoria());

        return PublicacaoResponse.from(repository.save(publicacao));
    }

    @Transactional
    public void excluir(Long id, String email) {
        Publicacao publicacao = buscarPublicacaoDaUsuaria(id, email);

        comentarioRepository.deleteByPublicacaoId(id);
        curtidaRepository.deleteByPublicacaoId(id);

        repository.delete(publicacao);
    }
}