const db = require("../database/connection");

module.exports = {
  async listarAlertas(req, res) {
    try {
      const sql = "SELECT * FROM alertas";
      const alertas = await db.query(sql);

      return res.status(200).json({
        sucesso: true,
        mensagem: "Aviso de ALERTAS",
        dados: alertas[0],
        ndados: alertas[0].length,
      });
    } catch (error) {
      return res.status(500).json({
        sucesso: false,
        mensagem: "Erro ao buscar usuários",
        dados: error.message,
      });
    }
  },
  async cadastrarAlertas(req, res) {
    try {
      const {
        id_alerta,
        id_agendamento,
        ale_tipoalerta,
        ale_descricao,
        ale_dthora,
        ale_gravidade,
      } = req.body;

      const slq = `INSERT INTO alertas
(alerta_mensagem, alerta_data, alerta_status, id_idoso, id_medic,
 alerta_horarioprevisto, alerta_retirado, alerta_horarioretirada)
VALUES
(?, ?, ?, ?, ?, ?, ?, ?);`;

      const values = [
        id_alerta,
        id_agendamento,
        ale_tipoalerta,
        ale_descricao,
        ale_dthora,
        ale_gravidade,
      ];

      const result = await db.query(slq, values);

      dados = {
        alerta_mensagem,
        alerta_data,
        alerta_status,
        id_idoso,
        id_medic,
        alerta_horarioprevisto,
        alerta_retirado,
        alerta_horarioretirada,
      };

      return res.status(200).json({
        sucesso: true,
        mensagem: "Cadastro de alertas",
        dados: dados,
      });
    } catch (error) {
      return res.status(500).json({
        sucesso: false,
        mensagem: "Erro ao buscar alertas",
        dados: error.message,
      });
    }
  },
  async editarAlertas(req, res) {
    try {
      const {
        alerta_mensagem,
        alerta_data,
        alerta_status,
        id_idoso,
        id_medic,
        alerta_horarioprevisto,
        alerta_retirado,
        alerta_horarioretirada,
      } = req.body;

      const { id_alerta } = req.params;

      const sql = `UPDATE alertas SET   id_agendamento = ?, ale_tipoalerta = ?, ale_descricao = ?, ale_dthora = ?, ale_gravidade = ? WHERE 'id_alerta = ?;`;

      const values = [
        alerta_mensagem,
        alerta_data,
        alerta_status,
        id_idoso,
        id_medic,
        alerta_horarioprevisto,
        alerta_retirado,
        alerta_horarioretirada,
        id_alerta,
      ];

      dados = {
        alerta_mensagem,
        alerta_data,
        alerta_status,
        id_idoso,
        id_medic,
        alerta_horarioprevisto,
        alerta_retirado,
        alerta_horarioretirada,
      };

      const result = await db.query(sql, values);

      if (result[0].affectedRows === 0) {
        return res.status(404).json({
          sucesso: false,
          mensagem: "Alerta não encontrado",
          dados: null,
        });
      }

      return res.status(200).json({
        sucesso: true,
        mensagem: "Alerta ${id_alerta} atualizado com sucesso!",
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
  async deletarAlertas(req, res) {
    const { id_alerta } = req.params;

    const sql = "DELETE FROM alertas WHERE id_alerta = ?";
    const values = [id_alerta];

    try {
      const result = await db.query(sql, values);

      if (result[0].affectedRows === 0) {
        return res.status(404).json({
          sucesso: false,
          mensagem: "Alerta não encontrado",
          dados: null,
        });
      }

      return res.status(200).json({
        sucesso: true,
        mensagem: "Alerta deletado com sucesso!",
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
