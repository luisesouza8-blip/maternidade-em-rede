
package br.com.maternidadeemrede.service;

import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.io.Decoders;
import io.jsonwebtoken.security.Keys;
import org.springframework.stereotype.Service;

import javax.crypto.SecretKey;
import java.util.Date;

@Service
public class JwtService {

    private final SecretKey key;

    public JwtService() {
        String secret = System.getenv("JWT_SECRET");

        if (secret == null || secret.isBlank()) {
            throw new IllegalStateException(
                "A variável JWT_SECRET não foi configurada."
            );
        }

        byte[] keyBytes = Decoders.BASE64.decode(secret);
        this.key = Keys.hmacShaKeyFor(keyBytes);
    }

    public String gerarToken(String email) {
        long tempoAtual = System.currentTimeMillis();

        return Jwts.builder()
                .subject(email)
                .issuedAt(new Date(tempoAtual))
                .expiration(new Date(tempoAtual + 86400000))
                .signWith(key)
                .compact();
    }

    public String extrairEmail(String token) {
        return Jwts.parser()
                .verifyWith(key)
                .build()
                .parseSignedClaims(token)
                .getPayload()
                .getSubject();
    }

    public boolean tokenValido(String token, String email) {
        try {
            return extrairEmail(token).equals(email);
        } catch (Exception e) {
            return false;
        }
    }
}
