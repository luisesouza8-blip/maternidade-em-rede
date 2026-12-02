
package br.com.maternidadeemrede.service;

import br.com.maternidadeemrede.model.Usuaria;
import br.com.maternidadeemrede.repository.UsuariaRepository;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class LoginService {

    private final UsuariaRepository repository;
    private final PasswordEncoder passwordEncoder;

    public LoginService(
            UsuariaRepository repository,
            PasswordEncoder passwordEncoder) {
        this.repository = repository;
        this.passwordEncoder = passwordEncoder;
    }

    public Usuaria autenticar(String email, String senha) {

        Usuaria usuaria = repository.findByEmail(email)
                .orElseThrow(() ->
                    new RuntimeException("E-mail ou senha inválidos.")
                );

        if (!passwordEncoder.matches(senha, usuaria.getSenha())) {
            throw new RuntimeException("E-mail ou senha inválidos.");
        }

        return usuaria;
    }
}

