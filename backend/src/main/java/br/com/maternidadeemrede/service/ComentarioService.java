
package br.com.maternidadeemrede.service;

import br.com.maternidadeemrede.dto.ComentarioResponse;
import br.com.maternidadeemrede.model.Comentario;
import br.com.maternidadeemrede.model.Publicacao;
import br.com.maternidadeemrede.model.Usuaria;
import br.com.maternidadeemrede.repository.ComentarioRepository;
import br.com.maternidadeemrede.repository.PublicacaoRepository;
import br.com.maternidadeemrede.repository.UsuariaRepository;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@Service
public class ComentarioService {

    private final ComentarioRepository comentarioRepository;
    private final PublicacaoRepository publicacaoRepository;
    private final UsuariaRepository usuariaRepository;

    public ComentarioService(
            ComentarioRepository comentarioRepository,
            PublicacaoRepository publicacaoRepository,
            UsuariaRepository usuariaRepository) {
        this.comentarioRepository = comentarioRepository;
        this.publicacaoRepository = publicacaoRepository;
        this.usuariaRepository = usuariaRepository;
    }

    private Usuaria buscarUsuaria(String email) {
        return usuariaRepository.findByEmail(email)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Usuária não encontrada."));
    }

    public ComentarioResponse cadastrar(
            Long publicacaoId, String conteudo, String email) {

        if (conteudo == null || conteudo.isBlank()) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "O comentário não pode estar vazio.");
        }

        Publicacao publicacao = publicacaoRepository.findById(publicacaoId)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Publicação não encontrada."));

        Usuaria usuaria = buscarUsuaria(email);

        Comentario comentario = new Comentario();
        comentario.setConteudo(conteudo.trim());
        comentario.setUsuaria(usuaria);
        comentario.setPublicacao(publicacao);

        Comentario salvo = comentarioRepository.save(comentario);

        return ComentarioResponse.from(salvo);
    }

    public List<ComentarioResponse> listarPorPublicacao(Long publicacaoId) {

        if (!publicacaoRepository.existsById(publicacaoId)) {
            throw new ResponseStatusException(
                    HttpStatus.NOT_FOUND,
                    "Publicação não encontrada.");
        }

        return comentarioRepository
                .findByPublicacaoIdOrderByDataComentarioAsc(publicacaoId)
                .stream()
                .map(ComentarioResponse::from)
                .toList();
    }

    public void excluir(Long id, Long publicacaoId, String email) {

        Comentario comentario = comentarioRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Comentário não encontrado."));

        if (!comentarioRepository.existsByIdAndPublicacaoId(id, publicacaoId)) {
            throw new ResponseStatusException(
                    HttpStatus.NOT_FOUND,
                    "Comentário não pertence a esta publicação.");
        }

        if (comentario.getUsuaria() == null
                || !comentario.getUsuaria().getEmail().equalsIgnoreCase(email)) {

            throw new ResponseStatusException(
                    HttpStatus.FORBIDDEN,
                    "Você não pode excluir este comentário.");
        }

        comentarioRepository.delete(comentario);
    }
}
