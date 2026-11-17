use bd_tcc_etim_124_medicamentos;

-- Dias da semana em que o medicamento deve ser tomado (0 = domingo ... 6 = sábado)
-- Ex.: '1,3,5' = segunda, quarta e sexta. NULL = todos os dias
ALTER TABLE agendamentos ADD agen_dias VARCHAR(20) NULL;
