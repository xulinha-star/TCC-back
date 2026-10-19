const db = require("../database/connection");

module.exports = {
  async listarMedicamentos(req, res) {
    try {
      const sql = "SELECT * FROM medicamentos";
      const medicamentos = await db.query(sql);

      return res.status(200).json({
        sucesso: true,
        mensagem: "Aviso de MEDICAMENTOS",
        dados: medicamentos[0],
        ndados: medicamentos[0].length,
      });
    } catch (error) {
      return res.status(500).json({
        sucesso: false,
        mensagem: "Erro ao buscar medicamentos",
        dados: error.message,
      });
    }
  },

  async cadastrarMedicamentos(req, res) {
    try {
      const { med_nome, med_dosagem, med_qtdisp, med_horario, id_idoso } =
        req.body;

      const sql = `INSERT INTO medicamentos
        (med_nome, med_dosagem, med_qtdisp, med_horario, id_idoso)
        VALUES (?, ?, ?, ?, ?);`;

      const values = [med_nome, med_dosagem, med_qtdisp, med_horario, id_idoso];
      const [result] = await db.query(sql, values);

      const dados = {
        id_medic: result.insertId,
        med_nome,
        med_dosagem,
        med_qtdisp,
        med_horario,
        id_idoso,
      };

      return res.status(200).json({
        sucesso: true,
        mensagem: "Cadastro de medicamentos",
        dados,
      });
    } catch (error) {
      return res.status(500).json({
        sucesso: false,
        mensagem: "Erro ao cadastrar medicamentos",
        dados: error.message,
      });
    }
  },

  async editarMedicamentos(req, res) {
    try {
      const { med_nome, med_dosagem, med_qtdisp, med_horario } = req.body;
      const { id_medicamento } = req.params;

      const sql = `UPDATE medicamentos
        SET med_nome = ?, med_dosagem = ?, med_qtdisp = ?, med_horario = ?
        WHERE id_medic = ?`;

      const values = [
        med_nome,
        med_dosagem,
        med_qtdisp,
        med_horario,
        id_medicamento,
      ];
      const [result] = await db.query(sql, values);

      if (result.affectedRows === 0) {
        return res.status(404).json({
          sucesso: false,
          mensagem: "Medicamento não encontrado",
          dados: null,
        });
      }

      return res.status(200).json({
        sucesso: true,
        mensagem: `Medicamento ${id_medicamento} atualizado com sucesso!`,
        dados: {
          id_medicamento,
          med_nome,
          med_dosagem,
          med_qtdisp,
          med_horario,
        },
      });
    } catch (error) {
      return res.status(500).json({
        sucesso: false,
        mensagem: "Erro ao atualizar medicamentos",
        dados: error.message,
      });
    }
  },

  async deletarMedicamentos(req, res) {
    const { id_medicamento } = req.params;

    const sql = "DELETE FROM medicamentos WHERE id_medic = ?";

    try {
      const [result] = await db.query(sql, [id_medicamento]);

      if (result.affectedRows === 0) {
        return res.status(404).json({
          sucesso: false,
          mensagem: "Medicamento não encontrado",
          dados: null,
        });
      }

      return res.status(200).json({
        sucesso: true,
        mensagem: "Medicamento deletado com sucesso!",
        dados: null,
      });
    } catch (error) {
      return res.status(500).json({
        sucesso: false,
        mensagem: "Erro ao deletar medicamentos",
        dados: error.message,
      });
    }
  },

  async pesquisarMedicamentos(req, res) {
    try {
      const { idoso, nome } = req.query;

      const med_nome = nome ? `%${nome}%` : `%`;

      // Filtro por idoso só é adicionado se vier na URL
      const sql = `
        SELECT med.id_medic, med.med_nome, med.med_dosagem, med.med_qtdisp,
               med.med_horario, ido.id_idoso, ido.ido_nome
        FROM medicamentos med
        INNER JOIN idosos ido ON ido.id_idoso = med.id_idoso
        WHERE med.med_nome LIKE ?
          ${idoso ? "AND med.id_idoso = ?" : ""}
        ORDER BY med.med_horario ASC
      `;

      const values = idoso ? [med_nome, idoso] : [med_nome];

      const [rows] = await db.query(sql, values);

      const dados = rows.map((medicamento) => ({
        id: medicamento.id_medic,
        nome: medicamento.med_nome,
        dosagem: medicamento.med_dosagem,
        quantidade: medicamento.med_qtdisp,
        horario: medicamento.med_horario,
        idoso: { id: medicamento.id_idoso, nome: medicamento.ido_nome },
      }));

      return res.status(200).json({
        sucesso: true,
        mensagem:
          dados.length > 0
            ? "Lista de medicamentos encontrada com sucesso."
            : "Nenhum medicamento encontrado com os critérios fornecidos.",
        ndados: dados.length,
        dados,
      });
    } catch (error) {
      return res.status(500).json({
        sucesso: false,
        mensagem: "Erro ao buscar medicamentos",
        dados: error.message,
      });
    }
  },
};
