
package br.com.maternidadeemrede.repository;

import br.com.maternidadeemrede.model.Usuaria;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;

public interface UsuariaRepository extends JpaRepository<Usuaria, Long> {

    boolean existsByEmail(String email);
    Optional<Usuaria> findByEmail(String email);

}


