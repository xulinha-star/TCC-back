const db = require("../database/connection");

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

    const sql = "DELETE FROM idosos WHERE id_idoso = ?";

    try {
      const [result] = await db.query(sql, [id_idoso]);

      if (result.affectedRows === 0) {
        return res.status(404).json({
          sucesso: false,
          mensagem: "Idoso não encontrado",
          dados: null,
        });
      }

      return res.status(200).json({
        sucesso: true,
        mensagem: "Idoso deletado com sucesso!",
        dados: null,
      });
    } catch (error) {
      return res.status(500).json({
        sucesso: false,
        mensagem: "Erro ao deletar idosos",
        dados: error.message,
      });
    }
  },
};
