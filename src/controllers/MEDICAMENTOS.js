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
      const {
        id_medic,
        med_nome,
        med_dosagem,
        med_qtdisp,
        med_horario,
        id_idoso,
      } = req.body;

      const slq = `INSERT INTO idosos
          (med_nome, med_dosagem, med_qtdisp, med_horario,  WHERE ' id_idoso = ?;'; )
VALUES
(?, ?, ?, ?, ?, ?, ?, ?);`;

      const values = [
        id_medic,
        med_nome,
        med_dosagem,
        med_qtdisp,
        med_horario,
        id_idoso,
      ];

      const result = await db.query(slq, values);

      dados = {
        id_medic,
        med_nome,
        med_dosagem,
        med_qtdisp,
        med_horario,
      };

      return res.status(200).json({
        sucesso: true,
        mensagem: "Cadastro de medicamentos",
        dados: dados,
      });
    } catch (error) {
      return res.status(500).json({
        sucesso: false,
        mensagem: "Erro ao buscar medicamentos",
        dados: error.message,
      });
    }
  },
  async editarMedicamentos(req, res) {
    try {
      const { med_nome, med_dosagem, med_qtdisp, med_horario } = req.body;

      const { id_medic } = req.params;

      const sql = `UPDATE medicamentos SET med_nome = ?, med_dosagem = ?, med_qtdisp = ?, med_horario = ? WHERE id_medic = ?`;

      const values = [med_nome, med_dosagem, med_qtdisp, med_horario, id_medic];

      const result = await db.query(sql, values);

      if (result[0].affectedRows === 0) {
        return res.status(404).json({
          sucesso: false,
          mensagem: "Medicamento não encontrado",
          dados: null,
        });
      }

      return res.status(200).json({
        sucesso: true,
        mensagem: "Medicamento ${id_medic} atualizado com sucesso!",
        dados: { med_nome, med_dosagem, med_qtdisp, med_horario },
      });
    } catch (error) {
      return res.status(500).json({
        sucesso: false,
        mensagem: "Erro ao buscar medicamentos",
        dados: error.message,
      });
    }
  },
  async deletarMedicamentos(req, res) {
    const { id_medic } = req.params;

    const sql = "DELETE FROM medicamentos WHERE id_medic = ?";
    const values = [id_medic];

    try {
      const result = await db.query(sql, values);

      if (result[0].affectedRows === 0) {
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
        mensagem: "Erro ao buscar medicamentos",
        dados: error.message,
      });
    }
  },
  async editarMedicamentos(req, res) {
    try {
      const { med_nome, med_dosagem, med_qtdisp, med_horario } = req.body;

      const { id_medic } = req.params;

      const sql = `UPDATE medicamentos SET med_nome = ?, med_dosagem = ?, med_qtdisp = ?, med_horario = ? WHERE id_medic = ?`;

      const values = [med_nome, med_dosagem, med_qtdisp, med_horario, id_medic];

      dados = {
        med_nome,
        med_dosagem,
        med_qtdisp,
        med_horario,
        id_medic,
      };

      const result = await db.query(sql, values);

      if (result[0].affectedRows === 0) {
        return res.status(404).json({
          sucesso: false,
          mensagem: "Medicamento não encontrado",
          dados: null,
        });
      }

      return res.status(200).json({
        sucesso: true,
        mensagem: "Medicamento ${id_medic} atualizado com sucesso!",
        dados: dados,
      });
    } catch (error) {
      return res.status(500).json({
        sucesso: false,
        mensagem: "Erro ao buscar medicamentos",
        dados: error.message,
      });
    }
  },
  async deletarMedicamentos(req, res) {
    const { id_medic } = req.params;

    const sql = "DELETE FROM medicamentos WHERE id_medic = ?";
    const values = [id_medic];

    try {
      const result = await db.query(sql, values);

      if (result[0].affectedRows === 0) {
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
        mensagem: "Erro ao buscar medicamentos",
        dados: error.message,
      });
    }
  },
};
