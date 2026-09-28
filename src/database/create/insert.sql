use bd_tcc_etim_124_medicamentos;

INSERT INTO usuarios
(usu_nome, usu_email, usu_senha, usu_telefone)
VALUES
('Maria Silva', 'maria@email.com', 'fdddhfhf', '(14) 99999-1111'),
('João Souza', 'joao@email.com', 'senha456', '(14) 98888-2222'),
('Ana Oliveira', 'ana@email.com', 'senha789', '(14) 97777-3333'),
('Carlos Santos', 'carlos@email.com', 'senha321', '(14) 96666-4444');

INSERT INTO usuarios
(usu_nome, usu_email, usu_senha, usu_telefone)
VALUES
('Maria Silva', 'maria@email.com', usu_senha (255), '(14) 99999-1111'),
('João Souza', 'joao@email.com', 'senha456', '(14) 98888-2222'),
('Ana Oliveira', 'ana@email.com', 'senha789', '(14) 97777-3333'),
('Carlos Santos', 'carlos@email.com', 'senha321', '(14) 96666-4444');


INSERT INTO idosos
(ido_nome, ido_idade, ido_peso, ido_altura, ido_doenca, id_usuario)
VALUES
('José da Silva', 72, 78.50, 1.72, 'Hipertensão', 1),
('Maria Souza', 68, 65.20, 1.60, 'Diabetes', 2),
('Antônio Oliveira', 81, 82.00, 1.75, 'Hipertensão e diabetes', 3),
('Joana Santos', 75, 70.30, 1.63, 'Artrite', 4);


INSERT INTO dispensadores
(dis_status, dis_pesoatual, dis_ultimaleitura)
VALUES
('Ativo', 850.50, '2026-09-03 07:30:00'),
('Ativo', 620.30, '2026-09-03 07:35:00'),
('Manutenção', 0.00, '2026-09-02 18:00:00'),
('Ativo', 430.80, '2026-09-03 07:40:00');



INSERT INTO medicamentos
(med_nome, med_dosagem, med_qtdisp, med_horario, id_idoso)
VALUES
('Losartana', '50 mg', 30, '08:00:00', 1),
('Metformina', '850 mg', 60, '12:00:00', 2),
('Losartana', '50 mg', 20, '08:00:00', 3),
('Metformina', '500 mg', 30, '18:00:00', 3),
('Ibuprofeno', '400 mg', 15, '14:00:00', 4);


INSERT INTO agendamentos
(agen_observacao, id_dispensador, agen_status, id_idoso, id_medic,
 agen_horarioprevisto, agen_retirado, agen_horarioretirada)
VALUES
('Tomar após o café da manhã', 1, 'Concluído', 1, 1,
 '08:00:00', TRUE, '2026-09-03 08:05:00'),
('Tomar após o almoço', 2, 'Pendente', 2, 2,
 '12:00:00', FALSE, NULL),
('Tomar pela manhã', 4, 'Pendente', 3, 3,
 '08:00:00', FALSE, NULL),
('Tomar após o jantar', 4, 'Concluído', 3, 4,
 '18:00:00', TRUE, '2026-09-02 18:10:00'),
('Tomar após as refeições', 1, 'Atrasado', 4, 5,
 '14:00:00', FALSE, NULL);


INSERT INTO alertas
(id_agendamento, ale_tipoalerta, ale_descricao, ale_dthora, ale_gravidade)
VALUES
(1, 'Retirada realizada',
 'Medicamento retirado pelo idoso no horário previsto.',
 '2026-09-03 08:05:00',
 'Baixa'),
(2, 'Horário próximo',
 'O horário para retirada do medicamento está próximo.',
 '2026-09-03 11:45:00',
 'Baixa'),
(3, 'Medicamento não retirado',
 'O medicamento ainda não foi retirado após o horário previsto.',
 '2026-09-03 08:30:00',
 'Média'),
(4, 'Retirada realizada',
 'Medicamento retirado com sucesso.',
 '2026-09-02 18:10:00',
 'Baixa'),
(5, 'Medicamento atrasado',
 'O medicamento não foi retirado no horário previsto.',
 '2026-09-03 14:30:00',
 'Alta');


SELECT * FROM usuarios;
SELECT * FROM idosos;
SELECT * FROM dispensadores;
SELECT * FROM medicamentos;
SELECT * FROM agendamentos;
SELECT * FROM alertas;

