
package br.com.maternidadeemrede.controller;

import br.com.maternidadeemrede.dto.PublicacaoResponse;
import br.com.maternidadeemrede.model.Publicacao;
import br.com.maternidadeemrede.service.PublicacaoService;

import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/publicacoes")
@CrossOrigin(origins = "http://localhost:5173")
public class PublicacaoController {

    private final PublicacaoService service;

    public PublicacaoController(PublicacaoService service) {
        this.service = service;
    }

    @PostMapping
    public ResponseEntity<PublicacaoResponse> cadastrar(
            @RequestBody Publicacao publicacao,
            Authentication authentication) {

        return ResponseEntity.ok(
                service.cadastrar(publicacao, authentication.getName()));
    }

    @GetMapping
    public ResponseEntity<List<PublicacaoResponse>> listarTodas() {
        return ResponseEntity.ok(service.listarTodas());
    }

    @GetMapping("/{id}")
    public ResponseEntity<PublicacaoResponse> buscarPorId(
            @PathVariable Long id) {

        return ResponseEntity.ok(service.buscarPorId(id));
    }

    @PutMapping("/{id}")
    public ResponseEntity<PublicacaoResponse> atualizar(
            @PathVariable Long id,
            @RequestBody Publicacao dados,
            Authentication authentication) {

        return ResponseEntity.ok(
                service.atualizar(id, dados, authentication.getName()));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> excluir(
            @PathVariable Long id,
            Authentication authentication) {

        service.excluir(id, authentication.getName());
        return ResponseEntity.noContent().build();
    }
}
