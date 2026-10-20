use bd_tcc_etim_124_medicamentos;

-- Chamados de suporte abertos pelos cuidadores na tela "Ajuda"
CREATE TABLE suporte (
    id_suporte INT PRIMARY KEY AUTO_INCREMENT,
    id_usuario INT NOT NULL,
    sup_assunto VARCHAR(100) NOT NULL,
    sup_descricao TEXT NOT NULL,
    sup_status VARCHAR(30) DEFAULT 'Aberto',
    sup_dthora DATETIME DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY (id_usuario)
        REFERENCES usuarios(id_usuario)
);
