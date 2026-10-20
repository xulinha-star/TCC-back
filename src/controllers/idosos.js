const db = require("../database/connection");
const fse = require("fs-extra");
const path = require("path");
const { gerarUrl } = require("../utils/gerarUrl");

module.exports = {
  async listarIdosos(req, res) {
    try {
      const sql = "SELECT * FROM idosos";
      const idosos = await db.query(sql);

      return res.status(200).json({
        sucesso: true,
        mensagem: "Aviso de IDOSOS",
        dados: idosos[0],
        ndados: idosos[0].length,
      });
    } catch (error) {
      return res.status(500).json({
        sucesso: false,
        mensagem: "Erro ao buscar idosos",
        dados: error.message,
      });
    }
  },

  async cadastrarIdosos(req, res) {
    try {
      const {
        ido_nome,
        ido_idade,
        ido_peso,
        ido_altura,
        ido_doenca,
        id_usuario,
      } = req.body;

      const sql = `INSERT INTO idosos
        (ido_nome, ido_idade, ido_peso, ido_altura, ido_doenca, id_usuario)
        VALUES (?, ?, ?, ?, ?, ?);`;

      const values = [
        ido_nome,
        ido_idade,
        ido_peso,
        ido_altura,
        ido_doenca,
        id_usuario,
      ];
      const [result] = await db.query(sql, values);

      const dados = {
        id_idoso: result.insertId,
        ido_nome,
        ido_idade,
        ido_peso,
        ido_altura,
        ido_doenca,
        id_usuario,
      };

      return res.status(200).json({
        sucesso: true,
        mensagem: "Cadastro de idosos",
        dados,
      });
    } catch (error) {
      return res.status(500).json({
        sucesso: false,
        mensagem: "Erro ao cadastrar idosos",
        dados: error.message,
      });
    }
  },

  async editarIdosos(req, res) {
    try {
      const { ido_nome, ido_idade, ido_peso, ido_altura, ido_doenca } =
        req.body;
      const { id_idoso } = req.params;

      const sql = `UPDATE idosos
        SET ido_nome = ?, ido_idade = ?, ido_peso = ?, ido_altura = ?, ido_doenca = ?
        WHERE id_idoso = ?`;

      const values = [
        ido_nome,
        ido_idade,
        ido_peso,
        ido_altura,
        ido_doenca,
        id_idoso,
      ];
      const [result] = await db.query(sql, values);

      if (result.affectedRows === 0) {
        return res.status(404).json({
          sucesso: false,
          mensagem: "Idoso não encontrado",
          dados: null,
        });
      }

      return res.status(200).json({
        sucesso: true,
        mensagem: `Idoso ${id_idoso} atualizado com sucesso!`,
        dados: {
          id_idoso,
          ido_nome,
          ido_idade,
          ido_peso,
          ido_altura,
          ido_doenca,
        },
      });
    } catch (error) {
      return res.status(500).json({
        sucesso: false,
        mensagem: "Erro ao atualizar idosos",
        dados: error.message,
      });
    }
  },

  async deletarIdosos(req, res) {
    const { id_idoso } = req.params;

    // Transação: apaga tudo que depende do idoso (alertas -> agendamentos -> medicamentos)
    // e só depois o idoso. Se algo falhar no meio, nada é apagado.
    const connection = await db.getConnection();

    try {
      await connection.beginTransaction();

      const [idosos] = await connection.query(
        "SELECT ido_foto FROM idosos WHERE id_idoso = ?",
        [id_idoso],
      );

      if (idosos.length === 0) {
        await connection.rollback();
        return res.status(404).json({
          sucesso: false,
          mensagem: "Idoso não encontrado",
          dados: null,
        });
      }

      const [medicamentos] = await connection.query(
        "SELECT med_img FROM medicamentos WHERE id_idoso = ?",
        [id_idoso],
      );

      // Agendamentos do idoso ou dos medicamentos dele
      const filtroAgendamentos = `
        SELECT id_agendamento FROM agendamentos
        WHERE id_idoso = ?
           OR id_medic IN (SELECT id_medic FROM medicamentos WHERE id_idoso = ?)
      `;

      const [alertas] = await connection.query(
        `DELETE FROM alertas WHERE id_agendamento IN (
           SELECT id_agendamento FROM (${filtroAgendamentos}) AS agen
         )`,
        [id_idoso, id_idoso],
      );
      const [agendamentos] = await connection.query(
        `DELETE FROM agendamentos
         WHERE id_idoso = ?
            OR id_medic IN (SELECT id_medic FROM medicamentos WHERE id_idoso = ?)`,
        [id_idoso, id_idoso],
      );
      const [medicamentosApagados] = await connection.query(
        "DELETE FROM medicamentos WHERE id_idoso = ?",
        [id_idoso],
      );
      await connection.query("DELETE FROM idosos WHERE id_idoso = ?", [id_idoso]);

      await connection.commit();

      // Apaga as imagens do idoso e dos medicamentos da pasta public
      if (idosos[0].ido_foto) {
        await fse.remove(path.join("public", "idosos", idosos[0].ido_foto));
      }
      for (const medicamento of medicamentos) {
        if (medicamento.med_img) {
          await fse.remove(path.join("public", "medicamentos", medicamento.med_img));
        }
      }

      return res.status(200).json({
        sucesso: true,
        mensagem: "Idoso deletado com sucesso!",
        dados: {
          alertas: alertas.affectedRows,
          agendamentos: agendamentos.affectedRows,
          medicamentos: medicamentosApagados.affectedRows,
        },
      });
    } catch (error) {
      await connection.rollback();
      return res.status(500).json({
        sucesso: false,
        mensagem: "Erro ao deletar idosos",
        dados: error.message,
      });
    } finally {
      connection.release();
    }
  },

  async pesquisarIdosos(req, res) {
    try {
      const { nome } = req.query;

      // Busca parcial: ?nome=jo encontra "José" e "Joana"
      const ido_nome = nome ? `%${nome}%` : `%`;

      const sql = `
        SELECT ido.id_idoso, ido.ido_nome, ido.ido_idade, ido.ido_peso,
               ido.ido_altura, ido.ido_doenca, ido.ido_foto,
               usu.id_usuario, usu.usu_nome
        FROM idosos ido
        INNER JOIN usuarios usu ON usu.id_usuario = ido.id_usuario
        WHERE ido.ido_nome LIKE ?
        ORDER BY ido.ido_nome ASC
      `;

      const [rows] = await db.query(sql, [ido_nome]);

      const dados = rows.map((idoso) => ({
        id: idoso.id_idoso,
        nome: idoso.ido_nome,
        idade: idoso.ido_idade,
        peso: idoso.ido_peso,
        altura: idoso.ido_altura,
        doenca: idoso.ido_doenca,
        foto: gerarUrl(idoso.ido_foto, "idosos", "sem-foto.svg"),
        responsavel: { id: idoso.id_usuario, nome: idoso.usu_nome },
      }));

      return res.status(200).json({
        sucesso: true,
        mensagem: "Lista de idosos",
        ndados: dados.length,
        dados,
      });
    } catch (error) {
      return res.status(500).json({
        sucesso: false,
        mensagem: "Erro ao buscar idosos",
        dados: error.message,
      });
    }
  },

  async buscarIdoso(req, res) {
    try {
      const { id_idoso } = req.params;

      // LEFT JOIN para trazer o idoso mesmo que ele ainda não tenha medicamentos
      const sql = `
        SELECT ido.id_idoso, ido.ido_nome, ido.ido_idade, ido.ido_peso,
               ido.ido_altura, ido.ido_doenca, ido.ido_foto,
               med.id_medic, med.med_nome, med.med_dosagem,
               med.med_qtdisp, med.med_horario, med.med_img
        FROM idosos ido
        LEFT JOIN medicamentos med ON med.id_idoso = ido.id_idoso
        WHERE ido.id_idoso = ?
        ORDER BY med.med_horario ASC
      `;

      const [rows] = await db.query(sql, [id_idoso]);

      if (rows.length === 0) {
        return res.status(404).json({
          sucesso: false,
          mensagem: `Idoso com id ${id_idoso} não encontrado.`,
          dados: null,
        });
      }

      // Dados do idoso vêm do primeiro registro (todas as linhas repetem esses valores)
      const idoso = {
        id: rows[0].id_idoso,
        nome: rows[0].ido_nome,
        idade: rows[0].ido_idade,
        peso: rows[0].ido_peso,
        altura: rows[0].ido_altura,
        doenca: rows[0].ido_doenca,
        foto: gerarUrl(rows[0].ido_foto, "idosos", "sem-foto.svg"),
        medicamentos: rows
          .filter((row) => row.id_medic !== null)
          .map((row) => ({
            id: row.id_medic,
            nome: row.med_nome,
            dosagem: row.med_dosagem,
            quantidade: row.med_qtdisp,
            horario: row.med_horario,
            imagem: gerarUrl(row.med_img, "medicamentos", "sem-imagem.svg"),
          })),
      };

      return res.status(200).json({
        sucesso: true,
        mensagem: `Dados do idoso ${idoso.nome}`,
        dados: idoso,
      });
    } catch (error) {
      return res.status(500).json({
        sucesso: false,
        mensagem: "Erro ao buscar idoso",
        dados: error.message,
      });
    }
  },

  async enviarFotoIdoso(req, res) {
    const { id_idoso } = req.params;
    const imagem = req.file;

    if (!imagem) {
      return res.status(400).json({
        sucesso: false,
        mensagem: "Envie a imagem no campo 'img' (Multipart).",
        dados: null,
      });
    }

    try {
      const [rows] = await db.query(
        "SELECT ido_foto FROM idosos WHERE id_idoso = ?",
        [id_idoso],
      );

      if (rows.length === 0) {
        // Registro não existe: apaga o arquivo que o Multer acabou de salvar
        await fse.remove(imagem.path);
        return res.status(404).json({
          sucesso: false,
          mensagem: "Idoso não encontrado",
          dados: null,
        });
      }

      const sql = "UPDATE idosos SET ido_foto = ? WHERE id_idoso = ?";
      await db.query(sql, [imagem.filename, id_idoso]);

      // Apaga a imagem antiga para não acumular arquivos na pasta public
      const imagemAntiga = rows[0].ido_foto;
      if (imagemAntiga) {
        await fse.remove(path.join("public", "idosos", imagemAntiga));
      }

      return res.status(200).json({
        sucesso: true,
        mensagem: "Imagem do idoso atualizada com sucesso!",
        dados: {
          id: Number(id_idoso),
          foto: gerarUrl(imagem.filename, "idosos", "sem-foto.svg"),
        },
      });
    } catch (error) {
      await fse.remove(imagem.path);
      return res.status(500).json({
        sucesso: false,
        mensagem: "Erro ao salvar imagem do idoso",
        dados: error.message,
      });
    }
  },
};
