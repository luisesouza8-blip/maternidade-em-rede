
package br.com.maternidadeemrede.controller;

import br.com.maternidadeemrede.dto.ComentarioResponse;
import br.com.maternidadeemrede.service.ComentarioService;

import org.springframework.http.HttpStatus;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/publicacoes/{publicacaoId}/comentarios")
@CrossOrigin(origins = "http://localhost:5173")
public class ComentarioController {

    private final ComentarioService comentarioService;

    public ComentarioController(ComentarioService comentarioService) {
        this.comentarioService = comentarioService;
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public ComentarioResponse cadastrar(
            @PathVariable Long publicacaoId,
            @RequestBody ComentarioRequest dados,
            Authentication authentication) {

        return comentarioService.cadastrar(
                publicacaoId,
                dados.conteudo(),
                authentication.getName()
        );
    }

    @GetMapping
    public List<ComentarioResponse> listar(
            @PathVariable Long publicacaoId) {

        return comentarioService.listarPorPublicacao(publicacaoId);
    }

        @DeleteMapping("/{comentarioId}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void excluir(
            @PathVariable Long publicacaoId,
            @PathVariable Long comentarioId,
            Authentication authentication) {

        comentarioService.excluir(
                comentarioId,
                publicacaoId,
                authentication.getName()
        );
    }

    public record ComentarioRequest(String conteudo) {}
}