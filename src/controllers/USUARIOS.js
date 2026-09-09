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
      const { usu_nome, usu_email, usu_senha, usu_telefon } = req.body;

      const slq = `INSERT INTO idosos
          (usu_nome, usu_email, usu_senha, usu_telefone  )
VALUES
(?, ?, ?, ?, ?, ?, ?, ?);`;

      const values = [id_usuario, usu_nome, usu_email, usu_senha, usu_telefon];

      const result = await db.query(slq, values);

      dados = {
        id_usuario,
        usu_nome,
        usu_email,
        usu_senha,
        usu_telefon,
      };

      return res.status(200).json({
        sucesso: true,
        mensagem: "Cadastro de usuários",
        dados: dados,
      });
    } catch (error) {
      return res.status(500).json({
        sucesso: false,
        mensagem: "Erro ao buscar usuários",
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
        mensagem: "Usuário ${id_usuario} atualizado com sucesso!",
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
  async editarUsuario(req, res) {
    try {
      const { usu_nome, usu_email, usu_senha, usu_telefone } = req.body;

      const { id_usuario } = req.params;

      const sql = `UPDATE usuarios SET usu_nome = ?, usu_email = ?, usu_senha = ?, usu_telefone = ? WHERE id_usuario = ?`;

      const values = [usu_nome, usu_email, usu_senha, usu_telefone, id_usuario];

      dados = {
        usu_nome,
        usu_email,
        usu_senha,
        usu_telefone,
        id_usuario,
      };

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
        mensagem: "Usuário ${id_usuario} atualizado com sucesso!",
        dados: dados,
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
};
