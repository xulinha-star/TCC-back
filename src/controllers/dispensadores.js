const db = require("../database/connection");

const normalizarDataHora = (valor) => {
  if (!valor) return null;

  if (typeof valor !== "string") return valor;

  const texto = valor.trim();
  const match = texto.match(
    /^(\d{4})-(\d{2})-(\d{2})[T\s](\d{2}):(\d{2}):(\d{2})(?:\.\d+)?(?:Z|[+-]\d{2}:?\d{2})?$/,
  );

  if (!match) return texto;

  const [, ano, mes, dia, hora, minuto, segundo] = match;
  return `${ano}-${mes}-${dia} ${hora}:${minuto}:${segundo}`;
};

module.exports = {
  async listarDispensadores(req, res) {
    try {
      const sql = "SELECT * FROM dispensadores";
      const dispensadores = await db.query(sql);

      return res.status(200).json({
        sucesso: true,
        mensagem: "Aviso de DISPENSADORES",
        dados: dispensadores[0],
        ndados: dispensadores[0].length,
      });
    } catch (error) {
      return res.status(500).json({
        sucesso: false,
        mensagem: "Erro ao buscar dispensadores",
        dados: error.message,
      });
    }
  },

  async cadastrarDispensadores(req, res) {
    try {
      const { dis_status, dis_pesoatual, dis_ultimaleitura } = req.body;
      const ultimaLeitura = normalizarDataHora(dis_ultimaleitura);

      const sql = `INSERT INTO dispensadores
        (dis_status, dis_pesoatual, dis_ultimaleitura)
        VALUES (?, ?, ?);`;

      const values = [dis_status, dis_pesoatual, ultimaLeitura];
      const [result] = await db.query(sql, values);

      const dados = {
        id_dispensador: result.insertId,
        dis_status,
        dis_pesoatual,
        dis_ultimaleitura,
      };

      return res.status(200).json({
        sucesso: true,
        mensagem: "Cadastro de dispensadores",
        dados,
      });
    } catch (error) {
      return res.status(500).json({
        sucesso: false,
        mensagem: "Erro ao cadastrar dispensadores",
        dados: error.message,
      });
    }
  },

  async editarDispensadores(req, res) {
    try {
      const { dis_status, dis_pesoatual, dis_ultimaleitura } = req.body;
      const { id_dispensador } = req.params;
      const ultimaLeitura = normalizarDataHora(dis_ultimaleitura);

      const sql = `UPDATE dispensadores
        SET dis_status = ?, dis_pesoatual = ?, dis_ultimaleitura = ?
        WHERE id_dispensador = ?`;

      const values = [dis_status, dis_pesoatual, ultimaLeitura, id_dispensador];
      const [result] = await db.query(sql, values);

      if (result.affectedRows === 0) {
        return res.status(404).json({
          sucesso: false,
          mensagem: "Dispensador não encontrado",
          dados: null,
        });
      }

      return res.status(200).json({
        sucesso: true,
        mensagem: `Dispensador ${id_dispensador} atualizado com sucesso!`,
        dados: { id_dispensador, dis_status, dis_pesoatual, dis_ultimaleitura },
      });
    } catch (error) {
      return res.status(500).json({
        sucesso: false,
        mensagem: "Erro ao atualizar dispensadores",
        dados: error.message,
      });
    }
  },

  async deletarDispensadores(req, res) {
    const { id_dispensador } = req.params;

    const sql = "DELETE FROM dispensadores WHERE id_dispensador = ?";

    try {
      const [result] = await db.query(sql, [id_dispensador]);

      if (result.affectedRows === 0) {
        return res.status(404).json({
          sucesso: false,
          mensagem: "Dispensador não encontrado",
          dados: null,
        });
      }

      return res.status(200).json({
        sucesso: true,
        mensagem: "Dispensador deletado com sucesso!",
        dados: null,
      });
    } catch (error) {
      return res.status(500).json({
        sucesso: false,
        mensagem: "Erro ao deletar dispensadores",
        dados: error.message,
      });
    }
  },
};
