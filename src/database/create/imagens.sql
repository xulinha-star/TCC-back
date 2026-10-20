use bd_tcc_etim_124_medicamentos;

-- Colunas para guardar o NOME do arquivo de imagem (o arquivo fica na pasta public/)
ALTER TABLE idosos ADD ido_foto VARCHAR(255) NULL;
ALTER TABLE medicamentos ADD med_img VARCHAR(255) NULL;
ALTER TABLE usuarios ADD usu_foto VARCHAR(255) NULL;
