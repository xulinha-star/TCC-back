const db = require("../../database/connection");

module.exports = {
  async login(request, response) {
    try {
      const { email, senha } = request.query;

      const sql = `
        SELECT usu_id, usu_nome, usu_email, usu_telefone
        FROM usuarios
        WHERE usu_email = ? AND usu_senha = ?;
      `;
      const values = [email, senha];
      const [rows] = await db.query(sql, values);

      if (rows.length < 1) {
        return response.status(403).json({
          sucesso: false,
          mensagem: "E-mail ou senha inválidos.",
          dados: null,
        });
      }

      const dados = rows.map((usuario) => ({
        id: usuario.usu_id,
        nome: usuario.usu_nome,
        email: usuario.usu_email,
        telefone: usuario.usu_telefone,
      }));

      return response.status(200).json({
        sucesso: true,
        mensagem: "Login efetuado com sucesso.",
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
