
package br.com.maternidadeemrede.controller;

import br.com.maternidadeemrede.model.Oportunidade;
import br.com.maternidadeemrede.service.OportunidadeService;

import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/oportunidades")
@CrossOrigin(origins = "http://localhost:5173")
public class OportunidadeController {

    private final OportunidadeService service;

    public OportunidadeController(OportunidadeService service) {
        this.service = service;
    }

    @PostMapping
    public ResponseEntity<Oportunidade> cadastrar(
            @RequestBody Oportunidade oportunidade,
            Authentication authentication) {

        return ResponseEntity.ok(
                service.cadastrar(oportunidade, authentication.getName()));
    }

    @GetMapping
    public ResponseEntity<List<Oportunidade>> listarTodas() {
        return ResponseEntity.ok(service.listarTodas());
    }

    @GetMapping("/{id}")
    public ResponseEntity<Oportunidade> buscarPorId(
            @PathVariable Long id) {

        return service.buscarPorId(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PutMapping("/{id}")
    public ResponseEntity<Oportunidade> atualizar(
            @PathVariable Long id,
            @RequestBody Oportunidade dados,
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
