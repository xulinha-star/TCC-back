const db = require("../../database/connection");

module.exports = {
  async listarAgendamentos(request, response) {
    try {
      const { status } = request.query;

      let sql = `
        SELECT 
          a.agen_id, a.agen_observacao, a.agen_status, 
          a.agen_horarioprevisto, a.agen_retirado, a.agen_horarioretirada,
          i.ido_nome, m.med_nome, d.dis_status
        FROM agendamentos a
        INNER JOIN idosos i ON i.ido_id = a.id_idoso
        INNER JOIN medicamentos m ON m.med_id = a.id_medic
        INNER JOIN dispensadores d ON d.dis_id = a.id_dispensador
      `;

      const values = [];

      if (status) {
        sql += ` WHERE a.agen_status = ?`;
        values.push(status);
      }

      const [rows] = await db.query(sql, values);

      const dados = rows.map((agendamento) => ({
        id: agendamento.agen_id,
        observacao: agendamento.agen_observacao,
        status: agendamento.agen_status,
        horarioPrevisto: agendamento.agen_horarioprevisto,
        retirado: Boolean(agendamento.agen_retirado),
        horarioRetirada: agendamento.agen_horarioretirada,
        idoso: agendamento.ido_nome,
        medicamento: agendamento.med_nome,
        statusDispensador: agendamento.dis_status,
      }));

      return response.status(200).json({
        sucesso: true,
        mensagem: "Lista de agendamentos.",
        nItens: dados.length,
        dados,
      });
    } catch (error) {
      return response.status(500).json({
        sucesso: false,
        mensagem: "Erro interno na requisição.",
        dados: error.message,
      });
    }
  },
};
