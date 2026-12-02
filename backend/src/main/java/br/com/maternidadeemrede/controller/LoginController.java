
package br.com.maternidadeemrede.controller;

import br.com.maternidadeemrede.model.Usuaria;
import br.com.maternidadeemrede.service.LoginService;
import br.com.maternidadeemrede.service.JwtService;
import br.com.maternidadeemrede.dto.UsuariaResponse;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/login")
@CrossOrigin(origins = "http://localhost:5173")
public class LoginController {

    private final LoginService loginService;
    private final JwtService jwtService;

    public LoginController(
            LoginService loginService,
            JwtService jwtService) {
        this.loginService = loginService;
        this.jwtService = jwtService;
    }

    @PostMapping
    public ResponseEntity<?> login(@RequestBody LoginRequest dados) {

        try {
            Usuaria usuaria = loginService.autenticar(
                    dados.email(),
                    dados.senha()
            );

            String token = jwtService.gerarToken(usuaria.getEmail());

            return ResponseEntity.ok(
                    new LoginResponse(
                            token,
                            UsuariaResponse.from(usuaria)
                    )
            );

        } catch (RuntimeException e) {
            return ResponseEntity.status(401)
                    .body("E-mail ou senha inválidos.");
        }
    }

    public record LoginRequest(String email, String senha) {}

    public record LoginResponse(
            String token,
            UsuariaResponse usuaria
    ) {}
}
