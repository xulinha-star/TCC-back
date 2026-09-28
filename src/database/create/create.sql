use bd_tcc_etim_124_medicamentos;

CREATE TABLE usuarios (
    id_usuario INT PRIMARY KEY AUTO_INCREMENT,
    usu_nome VARCHAR(100) NOT NULL,
    usu_email VARCHAR(150) NOT NULL,
    usu_senha VARCHAR(255) NOT NULL,
    usu_telefone VARCHAR(20)
);

CREATE TABLE idosos (
    id_idoso INT PRIMARY KEY AUTO_INCREMENT,
    ido_nome VARCHAR(100) NOT NULL,
    ido_idade INT,
    ido_peso DECIMAL(5,2),
    ido_altura DECIMAL(4,2),
    ido_doenca VARCHAR(255),
    id_usuario INT NOT NULL,

    FOREIGN KEY (id_usuario)
        REFERENCES usuarios(id_usuario)
);

CREATE TABLE dispensadores (
    id_dispensador INT PRIMARY KEY AUTO_INCREMENT,
    dis_status VARCHAR(30),
    dis_pesoatual DECIMAL(8,2),
    dis_ultimaleitura DATETIME
);

CREATE TABLE medicamentos (
    id_medic INT PRIMARY KEY AUTO_INCREMENT,
    med_nome VARCHAR(100) NOT NULL,
    med_dosagem VARCHAR(50),
    med_qtdisp INT,
    med_horario TIME,
    id_idoso INT NOT NULL,

    FOREIGN KEY (id_idoso)
        REFERENCES idosos(id_idoso)
);

CREATE TABLE agendamentos (
    id_agendamento INT PRIMARY KEY AUTO_INCREMENT,
    agen_observacao TEXT,
    id_dispensador INT NOT NULL,
    agen_status VARCHAR(30),
    id_idoso INT NOT NULL,
    id_medic INT NOT NULL,
    agen_horarioprevisto TIME,
    agen_retirado BOOLEAN DEFAULT FALSE,
    agen_horarioretirada DATETIME,

    FOREIGN KEY (id_dispensador)
        REFERENCES dispensadores(id_dispensador),

    FOREIGN KEY (id_idoso)
        REFERENCES idosos(id_idoso),

    FOREIGN KEY (id_medic)
        REFERENCES medicamentos(id_medic)
);

CREATE TABLE alertas (
    id_alerta INT PRIMARY KEY AUTO_INCREMENT,
    id_agendamento INT NOT NULL,
    ale_tipoalerta VARCHAR(100),
    ale_descricao TEXT,
    ale_dthora DATETIME,
    ale_gravidade VARCHAR(30),

    FOREIGN KEY (id_agendamento)
        REFERENCES agendamentos(id_agendamento)
);

