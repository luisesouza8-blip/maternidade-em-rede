
package br.com.maternidadeemrede.controller;

import br.com.maternidadeemrede.model.Curso;
import br.com.maternidadeemrede.service.CursoService;

import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/cursos")
@CrossOrigin(origins = "http://localhost:5173")
public class CursoController {

    private final CursoService service;

    public CursoController(CursoService service) {
        this.service = service;
    }

    @PostMapping
    public ResponseEntity<Curso> cadastrar(
            @RequestBody Curso curso,
            Authentication authentication) {

        return ResponseEntity.ok(
                service.cadastrar(curso, authentication.getName()));
    }

    @GetMapping
    public ResponseEntity<List<Curso>> listarTodos() {
        return ResponseEntity.ok(service.listarTodos());
    }

    @GetMapping("/{id}")
    public ResponseEntity<Curso> buscarPorId(
            @PathVariable Long id) {

        return service.buscarPorId(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PutMapping("/{id}")
    public ResponseEntity<Curso> atualizar(
            @PathVariable Long id,
            @RequestBody Curso dados,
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
