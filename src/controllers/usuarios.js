const db = require("../database/connection");
const fse = require("fs-extra");
const path = require("path");
const { gerarUrl } = require("../utils/gerarUrl");

// Troca os nomes das colunas do banco por nomes "tratados" para o front (sem a senha)
const formatarUsuario = (usuario) => ({
  id: usuario.id_usuario,
  nome: usuario.usu_nome,
  email: usuario.usu_email,
  telefone: usuario.usu_telefone,
  foto: gerarUrl(usuario.usu_foto, "usuarios", "sem-foto.svg"),
});

module.exports = {
  async buscarUsuario(req, res) {
    try {
      const { id_usuario } = req.params;

      const [rows] = await db.query(
        `SELECT id_usuario, usu_nome, usu_email, usu_telefone, usu_foto
         FROM usuarios WHERE id_usuario = ?`,
        [id_usuario],
      );

      if (rows.length === 0) {
        return res.status(404).json({
          sucesso: false,
          mensagem: "Usuário não encontrado",
          dados: null,
        });
      }

      return res.status(200).json({
        sucesso: true,
        mensagem: `Dados do usuário ${rows[0].usu_nome}`,
        dados: formatarUsuario(rows[0]),
      });
    } catch (error) {
      return res.status(500).json({
        sucesso: false,
        mensagem: "Erro ao buscar usuário",
        dados: error.message,
      });
    }
  },

  async enviarFotoUsuario(req, res) {
    const { id_usuario } = req.params;
    const imagem = req.file;

    if (!imagem) {
      return res.status(400).json({
        sucesso: false,
        mensagem: "Envie a imagem no campo 'img' (Multipart).",
        dados: null,
      });
    }

    try {
      const [rows] = await db.query(
        "SELECT usu_foto FROM usuarios WHERE id_usuario = ?",
        [id_usuario],
      );

      if (rows.length === 0) {
        // Registro não existe: apaga o arquivo que o Multer acabou de salvar
        await fse.remove(imagem.path);
        return res.status(404).json({
          sucesso: false,
          mensagem: "Usuário não encontrado",
          dados: null,
        });
      }

      await db.query("UPDATE usuarios SET usu_foto = ? WHERE id_usuario = ?", [
        imagem.filename,
        id_usuario,
      ]);

      // Apaga a foto antiga para não acumular arquivos na pasta public
      const fotoAntiga = rows[0].usu_foto;
      if (fotoAntiga) {
        await fse.remove(path.join("public", "usuarios", fotoAntiga));
      }

      return res.status(200).json({
        sucesso: true,
        mensagem: "Foto de perfil atualizada com sucesso!",
        dados: {
          id: Number(id_usuario),
          foto: gerarUrl(imagem.filename, "usuarios", "sem-foto.svg"),
        },
      });
    } catch (error) {
      await fse.remove(imagem.path);
      return res.status(500).json({
        sucesso: false,
        mensagem: "Erro ao salvar foto de perfil",
        dados: error.message,
      });
    }
  },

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

      // Não deixa dois usuários com o mesmo e-mail (o login é feito por ele)
      const [emailEmUso] = await db.query(
        "SELECT id_usuario FROM usuarios WHERE usu_email = ? AND id_usuario <> ?",
        [usu_email, id_usuario],
      );
      if (emailEmUso.length > 0) {
        return res.status(400).json({
          sucesso: false,
          mensagem: "Este e-mail já está sendo usado por outra conta.",
          dados: null,
        });
      }

      // Se a senha não vier (ou vier vazia), mantém a senha atual
      const sql = `UPDATE usuarios SET usu_nome = ?, usu_email = ?, usu_senha = COALESCE(?, usu_senha), usu_telefone = ? WHERE id_usuario = ?`;

      const values = [usu_nome, usu_email, usu_senha || null, usu_telefone, id_usuario];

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
        dados: { usu_nome, usu_email, usu_telefone },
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
