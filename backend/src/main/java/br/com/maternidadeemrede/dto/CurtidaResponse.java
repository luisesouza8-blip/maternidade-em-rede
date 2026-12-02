
package br.com.maternidadeemrede.dto;

public record CurtidaResponse(
    Long publicacaoId,
    long totalCurtidas,
    boolean curtiu
) {
}

