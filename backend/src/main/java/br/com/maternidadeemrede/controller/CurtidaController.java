
package br.com.maternidadeemrede.controller;

import br.com.maternidadeemrede.dto.CurtidaResponse;
import br.com.maternidadeemrede.service.CurtidaService;

import org.springframework.http.HttpStatus;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/publicacoes/{publicacaoId}/curtidas")
@CrossOrigin(origins = "http://localhost:5173")
public class CurtidaController {

    private final CurtidaService curtidaService;

    public CurtidaController(CurtidaService curtidaService) {
        this.curtidaService = curtidaService;
    }

    @GetMapping
    public CurtidaResponse consultar(
            @PathVariable Long publicacaoId,
            Authentication authentication) {

        return curtidaService.consultar(
                publicacaoId,
                authentication.getName()
        );
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public CurtidaResponse curtir(
            @PathVariable Long publicacaoId,
            Authentication authentication) {

        return curtidaService.curtir(
                publicacaoId,
                authentication.getName()
        );
    }

    @DeleteMapping
    public CurtidaResponse descurtir(
            @PathVariable Long publicacaoId,
            Authentication authentication) {

        return curtidaService.descurtir(
                publicacaoId,
                authentication.getName()
        );
    }
}

