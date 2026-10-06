const db = require("../../database/connection");

module.exports = {
  async listarMedicamentos(request, response) {
    try {
      const { nome, id_idoso } = request.query;

      const med_nome = nome ? `%${nome}%` : "%";

      let sql = `
        SELECT 
          m.med_id, m.med_nome, m.med_dosagem, 
          m.med_qtdisp, m.med_horario, i.ido_nome
        FROM medicamentos m
        INNER JOIN idosos i ON i.ido_id = m.id_idoso
        WHERE m.med_nome LIKE ?
      `;

      const values = [med_nome];

      if (id_idoso) {
        sql += ` AND m.id_idoso = ?`;
        values.push(id_idoso);
      }

      const [rows] = await db.query(sql, values);

      const dados = rows.map((med) => ({
        id: med.med_id,
        nome: med.med_nome,
        dosagem: med.med_dosagem,
        quantidadeDisponivel: med.med_qtdisp,
        horario: med.med_horario,
        nomeIdoso: med.ido_nome,
      }));

      return response.status(200).json({
        sucesso: true,
        mensagem: "Lista de medicamentos.",
        nItens: dados.length,
        dados,
      });
    } catch (error) {
      return response.status(500).json({
        sucesso: false,
        mensagem: "Erro na requisição.",
        dados: error.message,
      });
    }
  },
};
