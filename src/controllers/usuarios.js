const db = require("../database/connection");

module.exports = {
  async listarUsuarios(req, res) {
    try {
      const sql = "SELECT * FROM usuarios";
      const usuarios = await db.query(sql);

      return res.status(200).json({
        sucesso: true,
        mensagem: "Aviso de usuários",
        dados: usuarios[0],
        ndados: usuarios[0].length,
      });
    } catch (error) {
      return res.status(500).json({
        sucesso: false,
        mensagem: "Erro ao buscar usuários",
        dados: error.message,
      });
    }
  },
  async cadastrarUsuarios(req, res) {
    try {
      const { usu_nome, usu_email, usu_senha, usu_telefone } = req.body;

      const sql = `INSERT INTO usuarios
          (usu_nome, usu_email, usu_senha, usu_telefone  )
VALUES
(?, ?, ?, ?);`;

      const values = [usu_nome, usu_email, usu_senha, usu_telefone];

      const result = await db.query(sql, values);

      const dados = {
        usu_nome,
        usu_email,
        usu_senha,
        usu_telefone,
      };

      return res.status(200).json({
        sucesso: true,
        mensagem: "Cadastro de usuários",
        dados,
      });
    } catch (error) {
      return res.status(500).json({
        sucesso: false,
        mensagem: "Erro ao cadastrar usuários",
        dados: error.message,
      });
    }
  },
  async editarUsuarios(req, res) {
    try {
      const { usu_nome, usu_email, usu_senha, usu_telefone } = req.body;

      const { id_usuario } = req.params;

      const sql = `UPDATE usuarios SET usu_nome = ?, usu_email = ?, usu_senha = ?, usu_telefone = ? WHERE id_usuario = ?`;

      const values = [usu_nome, usu_email, usu_senha, usu_telefone, id_usuario];

      const result = await db.query(sql, values);

      if (result[0].affectedRows === 0) {
        return res.status(404).json({
          sucesso: false,
          mensagem: "Usuário não encontrado",
          dados: null,
        });
      }

      return res.status(200).json({
        sucesso: true,
        mensagem: `Usuário ${id_usuario} atualizado com sucesso!`,
        dados: { usu_nome, usu_email, usu_senha, usu_telefone },
      });
    } catch (error) {
      return res.status(500).json({
        sucesso: false,
        mensagem: "Erro ao buscar usuários",
        dados: error.message,
      });
    }
  },
  async deletarUsuarios(req, res) {
    const { id_usuario } = req.params;

    const sql = "DELETE FROM usuarios WHERE id_usuario = ?";
    const values = [id_usuario];

    try {
      const result = await db.query(sql, values);

      if (result[0].affectedRows === 0) {
        return res.status(404).json({
          sucesso: false,
          mensagem: "Usuário não encontrado",
          dados: null,
        });
      }

      return res.status(200).json({
        sucesso: true,
        mensagem: "Usuário deletado com sucesso!",
        dados: null,
      });
    } catch (error) {
      return res.status(500).json({
        sucesso: false,
        mensagem: "Erro ao buscar usuários",
        dados: error.message,
      });
    }
  },

  async login(req, res) {
    try {
      const { email, senha } = req.query;

      if (!email || !senha) {
        return res.status(400).json({
          sucesso: false,
          mensagem: "E-mail e senha são obrigatórios.",
          dados: null,
        });
      }

      const sql = `
        SELECT id_usuario, usu_nome, usu_email
        FROM usuarios
        WHERE usu_email = ? AND usu_senha = ?
      `;

      const [rows] = await db.query(sql, [email, senha]);

      if (rows.length < 1) {
        return res.status(403).json({
          sucesso: false,
          mensagem: "Login e/ou senha inválido.",
          dados: null,
        });
      }

      const dados = rows.map((usuario) => ({
        id: usuario.id_usuario,
        nome: usuario.usu_nome,
        email: usuario.usu_email,
      }));

      return res.status(200).json({
        sucesso: true,
        mensagem: "Login efetuado com sucesso",
        dados,
      });
    } catch (error) {
      return res.status(500).json({
        sucesso: false,
        mensagem: "Erro na requisição.",
        dados: error.message,
      });
    }
  },
};
