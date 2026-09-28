const db = require("../database/connection");

module.exports = {
  async listarAgendamentos(req, res) {
    try {
      const sql = "SELECT * FROM agendamentos";
      const agendamentos = await db.query(sql);

      return res.status(200).json({
        sucesso: true,
        mensagem: "Lista de agendamentos",
        dados: agendamentos[0],
        ndados: agendamentos[0].length,
      });
    } catch (error) {
      return res.status(500).json({
        sucesso: false,
        mensagem: "Erro ao buscar usuários",
        dados: error.message,
      });
    }
  },
  async cadastrarAgendamentos(req, res) {
    try {
      const {
        agen_observacao,
        id_dispensador,
        agen_status,
        id_idoso,
        id_medic,
        agen_horarioprevisto,
        agen_retirado,
        agen_horarioretirada,
      } = req.body;

      const slq = `INSERT INTO agendamentos
(agen_observacao, id_dispensador, agen_status, id_idoso, id_medic,
 agen_horarioprevisto, agen_retirado, agen_horarioretirada)
VALUES
(?, ?, ?, ?, ?, ?, ?, ?);`;

      const values = [
        agen_observacao,
        id_dispensador,
        agen_status,
        id_idoso,
        id_medic,
        agen_horarioprevisto,
        agen_retirado,
        agen_horarioretirada,
      ];

      const result = await db.query(slq, values);

      dados = {
        agen_observacao,
        id_dispensador,
        agen_status,
        id_idoso,
        id_medic,
        agen_horarioprevisto,
        agen_retirado,
        agen_horarioretirada,
      };

      return res.status(200).json({
        sucesso: true,
        mensagem: "Cadastro de agendamentos",
        dados: dados,
      });
    } catch (error) {
      return res.status(500).json({
        sucesso: false,
        mensagem: "Erro ao buscar agendamentos",
        dados: error.message,
      });
    }
  },
  async editarAgendamentos(req, res) {
    try {
      const {
        agen_observacao,
        id_dispensador,
        agen_status,
        id_idoso,
        id_medic,
        agen_horarioprevisto,
        agen_retirado,
        agen_horarioretirada,
      } = req.body;

      const { id_agendamento } = req.params;

      const sql = `UPDATE agendamentos SET   agen_observacao = ?, id_dispensador = ?, agen_status = ?, id_idoso = ?,  id_medic = ?, agen_horarioprevisto = ?, agen_retirado = ? agen_horarioretirada WHERE 
                                                                                                                                                                                             id_agendamento = ?;`;
      const values = [
        agen_observacao,
        id_dispensador,
        agen_status,
        id_idoso,
        id_medic,
        agen_horarioprevisto,
        agen_retirado,
        agen_horarioretirada,
        id_agendamento,
      ];

      dados = {
        agen_observacao,
        id_dispensador,
        agen_status,
        id_idoso,
        id_medic,
        agen_horarioprevisto,
        agen_retirado,
        agen_horarioretirada,
      };

      const result = await db.query(sql, values);

      if (result[0].affectedRows === 0) {
        return res.status(404).json({
          sucesso: false,
          mensagem: "Agendamento não encontrado",
          dados: null,
        });
      }

      return res.status(200).json({
        sucesso: true,
        mensagem: "usuario ${id_agendamento} atualizado com sucesso!",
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
  async deletarAgendamentos(req, res) {
    const { id_agendamento } = req.params;

    const sql = "DELETE FROM agendamentos WHERE id_agendamento = ?";
    const values = [id_agendamento];

    try {
      const result = await db.query(sql, values);

      if (result[0].affectedRows === 0) {
        return res.status(404).json({
          sucesso: false,
          mensagem: "Agendamento não encontrado",
          dados: null,
        });
      }

      return res.status(200).json({
        sucesso: true,
        mensagem: "Agendamento deletado com sucesso!",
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
