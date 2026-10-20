const db = require("../database/connection");

// Troca os nomes das colunas do banco por nomes "tratados" para o front
const formatarChamado = (chamado) => ({
  id: chamado.id_suporte,
  assunto: chamado.sup_assunto,
  descricao: chamado.sup_descricao,
  status: chamado.sup_status,
  dataHora: chamado.sup_dthora,
});

module.exports = {
  async listarSuporte(req, res) {
    try {
      const { usuario } = req.query;

      // Filtro por usuário só é adicionado se vier na URL
      const sql = `
        SELECT * FROM suporte
        ${usuario ? "WHERE id_usuario = ?" : ""}
        ORDER BY sup_dthora DESC
      `;
      const [rows] = await db.query(sql, usuario ? [usuario] : []);

      return res.status(200).json({
        sucesso: true,
        mensagem: "Lista de chamados de suporte",
        ndados: rows.length,
        dados: rows.map(formatarChamado),
      });
    } catch (error) {
      return res.status(500).json({
        sucesso: false,
        mensagem: "Erro ao buscar chamados de suporte",
        dados: error.message,
      });
    }
  },

  async cadastrarSuporte(req, res) {
    try {
      const { id_usuario, sup_assunto, sup_descricao } = req.body;

      if (!id_usuario || !sup_assunto || !sup_descricao) {
        return res.status(400).json({
          sucesso: false,
          mensagem: "Informe o assunto e descreva o problema.",
          dados: null,
        });
      }

      const sql = `INSERT INTO suporte (id_usuario, sup_assunto, sup_descricao)
        VALUES (?, ?, ?)`;
      const [result] = await db.query(sql, [id_usuario, sup_assunto, sup_descricao]);

      const [rows] = await db.query("SELECT * FROM suporte WHERE id_suporte = ?", [
        result.insertId,
      ]);

      return res.status(200).json({
        sucesso: true,
        mensagem: "Chamado de suporte enviado com sucesso!",
        dados: formatarChamado(rows[0]),
      });
    } catch (error) {
      return res.status(500).json({
        sucesso: false,
        mensagem: "Erro ao enviar chamado de suporte",
        dados: error.message,
      });
    }
  },
};
