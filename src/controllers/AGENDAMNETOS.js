const db = require("../database/connection");

module.exports = {
  async getAgendamentos(req, res) {
    try {
      return response.status(200).json({
        sucesso: true,
        messagem: " Lista de usuarios ",
        dados: null,
      });
    } catch (error) {
      return response.status(500).json({
        sucesso: false,
        messagem: "Erro ao buscar usuarios",
        dados: error.message,
      });
    }
  },
};
