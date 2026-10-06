const db = require("../../database/connection");

module.exports = {
  async listarAlertas(request, response) {
    try {
      const { gravidade } = request.query;

      let sql = `
        SELECT 
          al.id_alerta, al.ale_tipoalerta, al.ale_descricao, 
          al.ale_dthora, al.ale_gravidade, ag.agen_observacao
        FROM alertas al
        INNER JOIN agendamentos ag ON ag.agen_id = al.id_agendamento
      `;

      const values = [];

      if (gravidade) {
        sql += ` WHERE al.ale_gravidade = ?`;
        values.push(gravidade);
      }

      const [rows] = await db.query(sql, values);

      const dados = rows.map((alerta) => ({
        id: alerta.id_alerta,
        tipo: alerta.ale_tipoalerta,
        descricao: alerta.ale_descricao,
        dataHora: alerta.ale_dthora,
        gravidade: alerta.ale_gravidade,
        observacaoAgendamento: alerta.agen_observacao,
      }));

      return response.status(200).json({
        sucesso: true,
        mensagem: "Lista de alertas.",
        nItens: dados.length,
        dados,
      });
    } catch (error) {
      return response.status(500).json({
        sucesso: false,
        mensagem: "Erro interno ao consultar alertas.",
        dados: error.message,
      });
    }
  },
};
