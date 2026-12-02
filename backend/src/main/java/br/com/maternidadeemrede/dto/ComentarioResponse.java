
package br.com.maternidadeemrede.dto;

import br.com.maternidadeemrede.model.Comentario;
import java.time.LocalDateTime;

public record ComentarioResponse(
    Long id,
    String conteudo,
    LocalDateTime dataComentario,
    String nomeAutora,
    Long autoraId
) {
    public static ComentarioResponse from(Comentario comentario) {
        return new ComentarioResponse(
            comentario.getId(),
            comentario.getConteudo(),
            comentario.getDataComentario(),
            comentario.getUsuaria().getNome(),
            comentario.getUsuaria().getId()
        );
    }
}

