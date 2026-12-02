
package br.com.maternidadeemrede.controller;

import br.com.maternidadeemrede.dto.UsuariaResponse;
import br.com.maternidadeemrede.model.Usuaria;
import br.com.maternidadeemrede.service.UsuariaService;

import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/usuarias")
@CrossOrigin(origins = "http://localhost:5173")
public class UsuariaController {

    private final UsuariaService service;

    public UsuariaController(UsuariaService service) {
        this.service = service;
    }

    @PostMapping
    public ResponseEntity<UsuariaResponse> cadastrar(
            @RequestBody Usuaria usuaria) {

        Usuaria cadastrada = service.cadastrar(usuaria);

        return ResponseEntity.ok(UsuariaResponse.from(cadastrada));
    }

    @GetMapping
    public ResponseEntity<List<UsuariaResponse>> listarTodas() {

        List<UsuariaResponse> usuarias = service.listarTodas()
                .stream()
                .map(UsuariaResponse::from)
                .toList();

        return ResponseEntity.ok(usuarias);
    }

    @GetMapping("/{id}")
    public ResponseEntity<UsuariaResponse> buscarPorId(
            @PathVariable Long id,
            Authentication authentication) {

        return service.buscarPorId(id, authentication.getName())
                .map(UsuariaResponse::from)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PutMapping("/{id}")
    public ResponseEntity<UsuariaResponse> atualizar(
            @PathVariable Long id,
            @RequestBody Usuaria dados,
            Authentication authentication) {

        Usuaria atualizada = service.atualizar(
                id,
                dados,
                authentication.getName()
        );

        return ResponseEntity.ok(UsuariaResponse.from(atualizada));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> excluir(
            @PathVariable Long id,
            Authentication authentication) {

        service.excluir(id, authentication.getName());

        return ResponseEntity.noContent().build();
    }
}
