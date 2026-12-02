
package br.com.maternidadeemrede.dto;

import br.com.maternidadeemrede.model.Usuaria;
import java.time.LocalDateTime;

public record UsuariaResponse(
    Long id,
    String nome,
    String email,
    String profissao,
    String situacaoProfissional,
    String cidade,
    LocalDateTime dataCadastro
) {
    public static UsuariaResponse from(Usuaria usuaria) {
        return new UsuariaResponse(
            usuaria.getId(),
            usuaria.getNome(),
            usuaria.getEmail(),
            usuaria.getProfissao(),
            usuaria.getSituacaoProfissional(),
            usuaria.getCidade(),
            usuaria.getDataCadastro()
        );
    }
}
