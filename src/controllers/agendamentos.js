const db = require("../database/connection");

module.exports = {
  async listarAgendamentos(req, res) {
    try {
      const sql = "SELECT * FROM agendamentos";
      const [agendamentos] = await db.query(sql);

      return res.status(200).json({
        sucesso: true,
        mensagem: "Lista de agendamentos",
        dados: agendamentos,
        ndados: agendamentos.length,
      });
    } catch (error) {
      return res.status(500).json({
        sucesso: false,
        mensagem: "Erro ao buscar agendamentos",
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

      const sql = `INSERT INTO agendamentos
        (agen_observacao, id_dispensador, agen_status, id_idoso, id_medic,
        agen_horarioprevisto, agen_retirado, agen_horarioretirada)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?)`;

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

      const [result] = await db.query(sql, values);

      const dados = {
        id_agendamento: result.insertId,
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
        dados,
      });
    } catch (error) {
      return res.status(500).json({
        sucesso: false,
        mensagem: "Erro ao cadastrar agendamentos",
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

      const sql = `UPDATE agendamentos
        SET agen_observacao = ?,
            id_dispensador = ?,
            agen_status = ?,
            id_idoso = ?,
            id_medic = ?,
            agen_horarioprevisto = ?,
            agen_retirado = ?,
            agen_horarioretirada = ?
        WHERE id_agendamento = ?`;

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

      const [result] = await db.query(sql, values);

      if (result.affectedRows === 0) {
        return res.status(404).json({
          sucesso: false,
          mensagem: "Agendamento não encontrado",
          dados: null,
        });
      }

      return res.status(200).json({
        sucesso: true,
        mensagem: `Agendamento ${id_agendamento} atualizado com sucesso!`,
        dados: {
          id_agendamento,
          agen_observacao,
          id_dispensador,
          agen_status,
          id_idoso,
          id_medic,
          agen_horarioprevisto,
          agen_retirado,
          agen_horarioretirada,
        },
      });
    } catch (error) {
      return res.status(500).json({
        sucesso: false,
        mensagem: "Erro ao atualizar agendamentos",
        dados: error.message,
      });
    }
  },

  async deletarAgendamentos(req, res) {
    const { id_agendamento } = req.params;

    const sql = "DELETE FROM agendamentos WHERE id_agendamento = ?";

    try {
      const [result] = await db.query(sql, [id_agendamento]);

      if (result.affectedRows === 0) {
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
        mensagem: "Erro ao deletar agendamentos",
        dados: error.message,
      });
    }
  },

  async buscarAgendamentoPorId(request, response) {
    try {
      const { nome } = request.query;

      const ing_nome = nome ? `%${nome}%` : `%`;
      const sql = `
         
         SELECT   
          agen_observacao, id_dispensador, agen_status, id_idoso, id_medic, agen_horarioprevisto, agen_retirado, agen_horarioretirada

          FROM  
                 agendamentos

          WHERE 
                 
                  agen_observacao LIKE ? `;

      const values = [ing_nome];

      const [rows] = await db.query(sql, values);
      const nItens = rows.length;

      return response.status(200).json({
        sucesso: true,
        mensagem: "Busca de agendamento por nome",
        dados: rows,
        total: nItens,
      });
    } catch (error) {
      return response.status(500).json({
        sucesso: false,
        mensagem: "Erro ao buscar agendamento por nome",
        dados: error.message,
      });
    }
  },
};
