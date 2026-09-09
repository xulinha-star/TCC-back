const db = require("../database/connection");

module.exports = {
  async listarDispensadores(req, res) {
    try {
      const sql = "SELECT * FROM dispensadores";
      const dispensadores = await db.query(sql);

      return res.status(200).json({
        sucesso: true,
        mensagem: "Aviso de DISPENSADORES",
        dados: dispensadores[0],
        ndados: dispensadores[0].length,
      });
    } catch (error) {
      return res.status(500).json({
        sucesso: false,
        mensagem: "Erro ao buscar dispensadores",
        dados: error.message,
      });
    }
  },
  async cadastrarDispensadores(req, res) {
    try {
      const { id_dispensador, dis_status, dis_pesoatual, dis_ultimaleitura } =
        req.body;

      const slq = `INSERT INTO dispensadores
          (dis_status, dis_pesoatual, dis_ultimaleitura WHERE 'id_dispensador = ?;'; )
VALUES
(?, ?, ?, ?, ?, ?, ?, ?);`;

      const values = [
        id_dispensador,
        dis_status,
        dis_pesoatual,
        dis_ultimaleitura,
      ];

      const result = await db.query(slq, values);

      dados = {
        dis_status,
        dis_pesoatual,
        dis_ultimaleitura,
      };

      return res.status(200).json({
        sucesso: true,
        mensagem: "Cadastro de dispensadores",
        dados: dados,
      });
    } catch (error) {
      return res.status(500).json({
        sucesso: false,
        mensagem: "Erro ao buscar dispensadores",
        dados: error.message,
      });
    }
  },
  async editarDispensadores(req, res) {
    try {
      const { dis_status, dis_pesoatual, dis_ultimaleitura } = req.body;

      const { id_dispensador } = req.params;

      const sql = `UPDATE dispensadores SET dis_status = ?, dis_pesoatual = ?, dis_ultimaleitura = ? WHERE id_dispensador = ?`;

      const values = [
        dis_status,
        dis_pesoatual,
        dis_ultimaleitura,
        id_dispensador,
      ];

      const result = await db.query(sql, values);

      if (result[0].affectedRows === 0) {
        return res.status(404).json({
          sucesso: false,
          mensagem: "Dispensador não encontrado",
          dados: null,
        });
      }

      return res.status(200).json({
        sucesso: true,
        mensagem: "Dispensador ${id_dispensador} atualizado com sucesso!",
        dados: { dis_status, dis_pesoatual, dis_ultimaleitura },
      });
    } catch (error) {
      return res.status(500).json({
        sucesso: false,
        mensagem: "Erro ao buscar dispensadores",
        dados: error.message,
      });
    }
  },
  async deletarDispensadores(req, res) {
    const { id_dispensador } = req.params;

    const sql = "DELETE FROM dispensadores WHERE id_dispensador = ?";
    const values = [id_dispensador];

    try {
      const result = await db.query(sql, values);

      if (result[0].affectedRows === 0) {
        return res.status(404).json({
          sucesso: false,
          mensagem: "Dispensador não encontrado",
          dados: null,
        });
      }

      return res.status(200).json({
        sucesso: true,
        mensagem: "Dispensador deletado com sucesso!",
        dados: null,
      });
    } catch (error) {
      return res.status(500).json({
        sucesso: false,
        mensagem: "Erro ao buscar dispensadores",
        dados: error.message,
      });
    }
  },
  async editardispensadores(req, res) {
    try {
      const {
        dis_mensagem,
        dis_data,
        id_idoso,
        id_medic,
        dis_horarioprevisto,
        dis_retirado,
        dis_horarioretirada,
      } = req.body;

      const { id_dispensador } = req.params;

      const sql = `UPDATE dispensadores SET  dis_status = ?, dis_pesoatual = ?, dis_ultimaleitura = ? WHERE 'id_dispensador = ?;`;

      const values = [
        dis_mensagem,
        dis_data,
        dis_status,
        id_idoso,
        id_medic,
        dis_horarioprevisto,
        dis_retirado,
        dis_horarioretirada,
        id_dispensador,
      ];

      dados = {
        dis_mensagem,
        dis_data,
        dis_status,
        id_idoso,
        id_medic,
        dis_horarioprevisto,
        dis_retirado,
        dis_horarioretirada,
      };

      const result = await db.query(sql, values);

      if (result[0].affectedRows === 0) {
        return res.status(404).json({
          sucesso: false,
          mensagem: "Dispensador não encontrado",
          dados: null,
        });
      }

      return res.status(200).json({
        sucesso: true,
        mensagem: "Dispensador ${id_dispensador} atualizado com sucesso!",
        dados: dados,
      });
    } catch (error) {
      return res.status(500).json({
        sucesso: false,
        mensagem: "Erro ao buscar usuários",
        dados: error.message,
      });
    }
  },
  async deletarDispensadores(req, res) {
    const { id_dispensador } = req.params;

    const sql = "DELETE FROM dispensadores WHERE id_dispensador = ?";
    const values = [id_dispensador];

    try {
      const result = await db.query(sql, values);

      if (result[0].affectedRows === 0) {
        return res.status(404).json({
          sucesso: false,
          mensagem: "Dispensador não encontrado",
          dados: null,
        });
      }

      return res.status(200).json({
        sucesso: true,
        mensagem: "Dispensador deletado com sucesso!",
        dados: null,
      });
    } catch (error) {
      return res.status(500).json({
        sucesso: false,
        mensagem: "Erro ao buscar usuários",
        dados: error.message,
      });
    }
  },
};
