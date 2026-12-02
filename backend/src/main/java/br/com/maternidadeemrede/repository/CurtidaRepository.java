package br.com.maternidadeemrede.repository;

import br.com.maternidadeemrede.model.Curtida;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface CurtidaRepository extends JpaRepository<Curtida, Long> {

    Optional<Curtida> findByUsuariaIdAndPublicacaoId(
            Long usuariaId,
            Long publicacaoId
    );

    long countByPublicacaoId(Long publicacaoId);

    boolean existsByUsuariaIdAndPublicacaoId(
            Long usuariaId,
            Long publicacaoId
    );

    void deleteByPublicacaoId(Long publicacaoId);
}