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
        id_idoso,
        ido_nome,
        ido_idade,
        ido_peso,
        ido_altura,
        ido_doenca,
        id_usuario,
      } = req.body;

      const slq = `INSERT INTO idosos
          (ido_nome, ido_idade, ido_peso, ido_altura, ido_doenca, id_usuario WHERE ' id_idoso = ?;'; )
VALUES
(?, ?, ?, ?, ?, ?, ?, ?);`;

      const values = [
        id_idoso,
        ido_nome,
        ido_idade,
        ido_peso,
        ido_altura,
        ido_doenca,
        id_usuario,
      ];

      const result = await db.query(slq, values);

      dados = {
        id_idoso,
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
        dados: dados,
      });
    } catch (error) {
      return res.status(500).json({
        sucesso: false,
        mensagem: "Erro ao buscar idosos",
        dados: error.message,
      });
    }
  },
  async editarIdosos(req, res) {
    try {
      const { ido_nome, ido_idade, ido_peso, ido_altura, ido_doenca } =
        req.body;

      const { id_idoso } = req.params;

      const sql = `UPDATE idosos SET ido_nome = ?, ido_idade = ?, ido_peso = ?, ido_altura = ?, ido_doenca = ? WHERE id_idoso = ?`;

      const values = [
        ido_nome,
        ido_idade,
        ido_peso,
        ido_altura,
        ido_doenca,
        id_idoso,
      ];

      const result = await db.query(sql, values);

      if (result[0].affectedRows === 0) {
        return res.status(404).json({
          sucesso: false,
          mensagem: "Idoso não encontrado",
          dados: null,
        });
      }

      return res.status(200).json({
        sucesso: true,
        mensagem: "Idoso ${id_idoso} atualizado com sucesso!",
        dados: { ido_nome, ido_idade, ido_peso, ido_altura, ido_doenca },
      });
    } catch (error) {
      return res.status(500).json({
        sucesso: false,
        mensagem: "Erro ao buscar idosos",
        dados: error.message,
      });
    }
  },
  async deletarIdosos(req, res) {
    const { id_idoso } = req.params;

    const sql = "DELETE FROM idosos WHERE id_idoso = ?";
    const values = [id_idoso];

    try {
      const result = await db.query(sql, values);

      if (result[0].affectedRows === 0) {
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
        mensagem: "Erro ao buscar idosos",
        dados: error.message,
      });
    }
  },
  async editarIdosos(req, res) {
    try {
      const { ido_nome, ido_idade, ido_peso, ido_altura, ido_doenca } =
        req.body;

      const { id_idoso } = req.params;

      const sql = `UPDATE idosos SET ido_nome = ?, ido_idade = ?, ido_peso = ?, ido_altura = ?, ido_doenca = ? WHERE id_idoso = ?`;

      const values = [
        ido_nome,
        ido_idade,
        ido_peso,
        ido_altura,
        ido_doenca,
        id_idoso,
      ];

      dados = {
        ido_nome,
        ido_idade,
        ido_peso,
        ido_altura,
        ido_doenca,
        id_idoso,
      };

      const result = await db.query(sql, values);

      if (result[0].affectedRows === 0) {
        return res.status(404).json({
          sucesso: false,
          mensagem: "Idoso não encontrado",
          dados: null,
        });
      }

      return res.status(200).json({
        sucesso: true,
        mensagem: "Idoso ${id_idoso} atualizado com sucesso!",
        dados: dados,
      });
    } catch (error) {
      return res.status(500).json({
        sucesso: false,
        mensagem: "Erro ao buscar idosos",
        dados: error.message,
      });
    }
  },
  async deletarIdosos(req, res) {
    const { id_idoso } = req.params;

    const sql = "DELETE FROM idosos WHERE id_idoso = ?";
    const values = [id_idoso];

    try {
      const result = await db.query(sql, values);

      if (result[0].affectedRows === 0) {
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
        mensagem: "Erro ao buscar idosos",
        dados: error.message,
      });
    }
  },
};
