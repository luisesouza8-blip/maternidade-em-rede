
package br.com.maternidadeemrede.service;

import br.com.maternidadeemrede.dto.CurtidaResponse;
import br.com.maternidadeemrede.model.Curtida;
import br.com.maternidadeemrede.model.Publicacao;
import br.com.maternidadeemrede.model.Usuaria;
import br.com.maternidadeemrede.repository.CurtidaRepository;
import br.com.maternidadeemrede.repository.PublicacaoRepository;
import br.com.maternidadeemrede.repository.UsuariaRepository;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

@Service
public class CurtidaService {

    private final CurtidaRepository curtidaRepository;
    private final PublicacaoRepository publicacaoRepository;
    private final UsuariaRepository usuariaRepository;

    public CurtidaService(
            CurtidaRepository curtidaRepository,
            PublicacaoRepository publicacaoRepository,
            UsuariaRepository usuariaRepository) {
        this.curtidaRepository = curtidaRepository;
        this.publicacaoRepository = publicacaoRepository;
        this.usuariaRepository = usuariaRepository;
    }

    private Usuaria buscarUsuaria(String email) {
        return usuariaRepository.findByEmail(email)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Usuária não encontrada."));
    }

    private Publicacao buscarPublicacao(Long publicacaoId) {
        return publicacaoRepository.findById(publicacaoId)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Publicação não encontrada."));
    }

    private CurtidaResponse montarResposta(
            Long publicacaoId, Long usuariaId) {

        long total = curtidaRepository.countByPublicacaoId(publicacaoId);

        boolean curtiu = curtidaRepository
                .existsByUsuariaIdAndPublicacaoId(
                        usuariaId, publicacaoId);

        return new CurtidaResponse(publicacaoId, total, curtiu);
    }

    @Transactional(readOnly = true)
    public CurtidaResponse consultar(Long publicacaoId, String email) {
        Usuaria usuaria = buscarUsuaria(email);
        buscarPublicacao(publicacaoId);

        return montarResposta(publicacaoId, usuaria.getId());
    }

    @Transactional
    public CurtidaResponse curtir(Long publicacaoId, String email) {
        Usuaria usuaria = buscarUsuaria(email);
        Publicacao publicacao = buscarPublicacao(publicacaoId);

        boolean jaCurtiu = curtidaRepository
                .existsByUsuariaIdAndPublicacaoId(
                        usuaria.getId(), publicacaoId);

        if (!jaCurtiu) {
            Curtida curtida = new Curtida();
            curtida.setUsuaria(usuaria);
            curtida.setPublicacao(publicacao);
            curtidaRepository.save(curtida);
        }

        return montarResposta(publicacaoId, usuaria.getId());
    }

    @Transactional
    public CurtidaResponse descurtir(Long publicacaoId, String email) {
        Usuaria usuaria = buscarUsuaria(email);
        buscarPublicacao(publicacaoId);

        curtidaRepository
                .findByUsuariaIdAndPublicacaoId(
                        usuaria.getId(), publicacaoId)
                .ifPresent(curtidaRepository::delete);

        return montarResposta(publicacaoId, usuaria.getId());
    }
}
