
package br.com.maternidadeemrede.dto;

import br.com.maternidadeemrede.model.Publicacao;
import java.time.LocalDateTime;

public record PublicacaoResponse(
    Long id,
    String titulo,
    String conteudo,
    String categoria,
    LocalDateTime dataPublicacao,
    String nomeAutora,
    Long autoraId
) {
    public static PublicacaoResponse from(Publicacao publicacao) {
        return new PublicacaoResponse(
            publicacao.getId(),
            publicacao.getTitulo(),
            publicacao.getConteudo(),
            publicacao.getCategoria(),
            publicacao.getDataPublicacao(),
            publicacao.getUsuaria().getNome(),
            publicacao.getUsuaria().getId()
        );
    }
}
