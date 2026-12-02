package br.com.maternidadeemrede.service;

import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.io.Decoders;
import io.jsonwebtoken.security.Keys;
import org.springframework.stereotype.Service;

import javax.crypto.SecretKey;
import java.util.Date;

@Service
public class JwtService {

    private static final String SECRET_KEY =
            "bWF0ZXJuaWRhZGVlbXJlZGUyMDI2c2VjcmV0a2V5MTIzNDU2Nzg5MDEyMzQ1Njc4OTA=";

    private final SecretKey key;

    public JwtService() {
        byte[] keyBytes = Decoders.BASE64.decode(SECRET_KEY);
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
