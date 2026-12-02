
package br.com.maternidadeemrede.model;

import jakarta.persistence.*;

@Entity
@Table(
    name = "curtidas",
    uniqueConstraints = {
        @UniqueConstraint(
            columnNames = {"usuaria_id", "publicacao_id"}
        )
    }
)
public class Curtida {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "usuaria_id", nullable = false)
    private Usuaria usuaria;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "publicacao_id", nullable = false)
    private Publicacao publicacao;

    public Curtida() {
    }

    public Long getId() {
        return id;
    }

    public Usuaria getUsuaria() {
        return usuaria;
    }

    public void setUsuaria(Usuaria usuaria) {
        this.usuaria = usuaria;
    }

    public Publicacao getPublicacao() {
        return publicacao;
    }

    public void setPublicacao(Publicacao publicacao) {
        this.publicacao = publicacao;
    }
}
