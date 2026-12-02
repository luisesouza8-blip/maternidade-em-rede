package br.com.maternidadeemrede.repository;

import br.com.maternidadeemrede.model.Comentario;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface ComentarioRepository extends JpaRepository<Comentario, Long> {

    List<Comentario> findByPublicacaoIdOrderByDataComentarioAsc(Long publicacaoId);

    boolean existsByIdAndPublicacaoId(Long id, Long publicacaoId);

    void deleteByPublicacaoId(Long publicacaoId);
}