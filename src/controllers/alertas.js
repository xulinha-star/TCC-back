const db = require("../database/connection");

const normalizarDataHora = (valor) => {
  if (!valor) return null;

  if (typeof valor !== "string") return valor;

  const texto = valor.trim();
  const match = texto.match(
    /^(\d{4})-(\d{2})-(\d{2})[T\s](\d{2}):(\d{2}):(\d{2})(?:\.\d+)?(?:Z|[+-]\d{2}:?\d{2})?$/
  );

  if (!match) return texto;

  const [, ano, mes, dia, hora, minuto, segundo] = match;
  return `${ano}-${mes}-${dia} ${hora}:${minuto}:${segundo}`;
};

module.exports = {
  async listarAlertas(req, res) {
    try {
      const sql = "SELECT * FROM alertas";
      const [alertas] = await db.query(sql);

      return res.status(200).json({
        sucesso: true,
        mensagem: "Aviso de ALERTAS",
        dados: alertas,
        ndados: alertas.length,
      });
    } catch (error) {
      return res.status(500).json({
        sucesso: false,
        mensagem: "Erro ao buscar alertas",
        dados: error.message,
      });
    }
  },

  async cadastrarAlertas(req, res) {
    try {
      const {
        id_agendamento,
        ale_tipoalerta,
        ale_descricao,
        ale_dthora,
        ale_gravidade,
      } = req.body;

      const dataHora = normalizarDataHora(ale_dthora);

      const sql = `INSERT INTO alertas
        (id_agendamento, ale_tipoalerta, ale_descricao, ale_dthora, ale_gravidade)
        VALUES (?, ?, ?, ?, ?)`;

      const values = [
        id_agendamento,
        ale_tipoalerta,
        ale_descricao,
        dataHora,
        ale_gravidade,
      ];

      const [result] = await db.query(sql, values);

      const dados = {
        id_alerta: result.insertId,
        id_agendamento,
        ale_tipoalerta,
        ale_descricao,
        ale_dthora: dataHora,
        ale_gravidade,
      };

      return res.status(200).json({
        sucesso: true,
        mensagem: "Cadastro de alertas",
        dados,
      });
    } catch (error) {
      return res.status(500).json({
        sucesso: false,
        mensagem: "Erro ao cadastrar alertas",
        dados: error.message,
      });
    }
  },

  async editarAlertas(req, res) {
    try {
      const {
        id_agendamento,
        ale_tipoalerta,
        ale_descricao,
        ale_dthora,
        ale_gravidade,
      } = req.body;

      const { id_alerta } = req.params;
      const dataHora = normalizarDataHora(ale_dthora);

      const sql = `UPDATE alertas
        SET id_agendamento = ?, ale_tipoalerta = ?, ale_descricao = ?, ale_dthora = ?, ale_gravidade = ?
        WHERE id_alerta = ?`;

      const values = [
        id_agendamento,
        ale_tipoalerta,
        ale_descricao,
        dataHora,
        ale_gravidade,
        id_alerta,
      ];

      const [result] = await db.query(sql, values);

      if (result.affectedRows === 0) {
        return res.status(404).json({
          sucesso: false,
          mensagem: "Alerta não encontrado",
          dados: null,
        });
      }

      return res.status(200).json({
        sucesso: true,
        mensagem: `Alerta ${id_alerta} atualizado com sucesso!`,
        dados: {
          id_alerta,
          id_agendamento,
          ale_tipoalerta,
          ale_descricao,
          ale_dthora: dataHora,
          ale_gravidade,
        },
      });
    } catch (error) {
      return res.status(500).json({
        sucesso: false,
        mensagem: "Erro ao atualizar alertas",
        dados: error.message,
      });
    }
  },

  async deletarAlertas(req, res) {
    const { id_alerta } = req.params;

    const sql = "DELETE FROM alertas WHERE id_alerta = ?";

    try {
      const [result] = await db.query(sql, [id_alerta]);

      if (result.affectedRows === 0) {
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
        mensagem: "Erro ao deletar alertas",
        dados: error.message,
      });
    }
  },
};
