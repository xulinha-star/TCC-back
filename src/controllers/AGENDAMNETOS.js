const db = require("../database/connection");

module.exports = {
  async listarAgendamentos(req, res) {
    try {
      const sql = "SELECT * FROM agendamentos";
      const agendamentos = await db.query(sql);

      return res.status(200).json({
        sucesso: true,
        mensagem: "Lista de agendamentos",
        dados: agendamnetos[0],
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
      return res.status(200).json({
        sucesso: true,
        mensagem: "Edição de usuários",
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
  async deletarAgendamentos(req, res) {
    try {
      return res.status(200).json({
        sucesso: true,
        mensagem: "Deleção de usuários",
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
