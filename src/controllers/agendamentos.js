const db = require("../database/connection");

// SELECT base com INNER JOIN nas três chaves estrangeiras do agendamento
const SQL_AGENDAMENTOS = `
  SELECT agen.id_agendamento, agen.agen_horarioprevisto, agen.agen_status,
         agen.agen_retirado, agen.agen_horarioretirada, agen.agen_observacao,
         agen.agen_dias,
         ido.id_idoso, ido.ido_nome,
         med.id_medic, med.med_nome, med.med_dosagem,
         dis.id_dispensador, dis.dis_status
  FROM agendamentos agen
  INNER JOIN idosos ido ON ido.id_idoso = agen.id_idoso
  INNER JOIN medicamentos med ON med.id_medic = agen.id_medic
  INNER JOIN dispensadores dis ON dis.id_dispensador = agen.id_dispensador
`;

// Troca os nomes das colunas do banco por nomes "tratados" para o front
const formatarAgendamento = (agen) => ({
  id: agen.id_agendamento,
  horarioPrevisto: agen.agen_horarioprevisto,
  status: agen.agen_status,
  retirado: !!agen.agen_retirado,
  horarioRetirada: agen.agen_horarioretirada,
  observacao: agen.agen_observacao,
  // Dias da semana (0 = domingo ... 6 = sábado). null = todos os dias
  dias: agen.agen_dias ? agen.agen_dias.split(",").map(Number) : null,
  idoso: { id: agen.id_idoso, nome: agen.ido_nome },
  medicamento: {
    id: agen.id_medic,
    nome: agen.med_nome,
    dosagem: agen.med_dosagem,
  },
  dispensador: { id: agen.id_dispensador, status: agen.dis_status },
});

// Aceita [1, 3, 5] ou "1,3,5" e guarda no banco como "1,3,5" (null = todos os dias)
const normalizarDias = (dias) => {
  if (dias === undefined) return undefined;
  if (dias === null || dias === "") return null;
  const lista = (Array.isArray(dias) ? dias : String(dias).split(","))
    .map(Number)
    .filter((dia) => Number.isInteger(dia) && dia >= 0 && dia <= 6);
  const unicos = [...new Set(lista)].sort();
  return unicos.length === 0 || unicos.length === 7 ? null : unicos.join(",");
};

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
        agen_dias,
      } = req.body;

      const dias = normalizarDias(agen_dias) ?? null;

      const sql = `INSERT INTO agendamentos
        (agen_observacao, id_dispensador, agen_status, id_idoso, id_medic,
        agen_horarioprevisto, agen_retirado, agen_horarioretirada, agen_dias)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`;

      const values = [
        agen_observacao,
        id_dispensador,
        agen_status,
        id_idoso,
        id_medic,
        agen_horarioprevisto,
        agen_retirado,
        agen_horarioretirada,
        dias,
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
        agen_dias: dias,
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
        agen_dias,
      } = req.body;

      const { id_agendamento } = req.params;

      // Se agen_dias não vier no corpo, mantém os dias que já estavam salvos
      const manterDias = agen_dias === undefined;

      const sql = `UPDATE agendamentos
        SET agen_observacao = ?,
            id_dispensador = ?,
            agen_status = ?,
            id_idoso = ?,
            id_medic = ?,
            agen_horarioprevisto = ?,
            agen_retirado = ?,
            agen_horarioretirada = ?,
            agen_dias = ${manterDias ? "agen_dias" : "?"}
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
        ...(manterDias ? [] : [normalizarDias(agen_dias)]),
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

    // Transação: apaga primeiro os alertas do agendamento (o banco não deixa
    // apagar um agendamento que ainda tem alertas) e depois o agendamento
    const connection = await db.getConnection();

    try {
      await connection.beginTransaction();

      const [alertas] = await connection.query(
        "DELETE FROM alertas WHERE id_agendamento = ?",
        [id_agendamento],
      );
      const [result] = await connection.query(
        "DELETE FROM agendamentos WHERE id_agendamento = ?",
        [id_agendamento],
      );

      if (result.affectedRows === 0) {
        await connection.rollback();
        return res.status(404).json({
          sucesso: false,
          mensagem: "Agendamento não encontrado",
          dados: null,
        });
      }

      await connection.commit();

      return res.status(200).json({
        sucesso: true,
        mensagem: "Agendamento deletado com sucesso!",
        dados: { alertas: alertas.affectedRows },
      });
    } catch (error) {
      await connection.rollback();
      return res.status(500).json({
        sucesso: false,
        mensagem: "Erro ao deletar agendamentos",
        dados: error.message,
      });
    } finally {
      connection.release();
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

  async pesquisarAgendamentos(req, res) {
    const {
      idoso,
      status,
      retirado,
      observacao,
      page = 1,
      limit = 10,
    } = req.query;
    const offset = (parseInt(page) - 1) * parseInt(limit);

    try {
      // Query dinâmica: cada filtro só entra no WHERE se vier na URL
      const filtros = [];
      const values = [];

      if (idoso) {
        filtros.push("agen.id_idoso = ?");
        values.push(idoso);
      }
      if (status) {
        filtros.push("agen.agen_status LIKE ?");
        values.push(`%${status}%`);
      }
      if (retirado !== undefined) {
        filtros.push("agen.agen_retirado = ?");
        values.push(retirado);
      }
      if (observacao) {
        filtros.push("agen.agen_observacao LIKE ?");
        values.push(`%${observacao}%`);
      }

      const where = filtros.length ? `WHERE ${filtros.join(" AND ")}` : "";

      // Total de itens (sem paginação) para o header X-Total-Count
      const countQuery = `
        SELECT COUNT(*) AS total
        FROM agendamentos agen
        ${where}
      `;
      const [[{ total }]] = await db.query(countQuery, values);

      const listQuery = `
        ${SQL_AGENDAMENTOS}
        ${where}
        ORDER BY agen.agen_horarioprevisto ASC
        LIMIT ?, ?
      `;
      const [agendamentos] = await db.query(listQuery, [
        ...values,
        offset,
        parseInt(limit),
      ]);

      const dados = agendamentos.map(formatarAgendamento);

      res.setHeader("X-Total-Count", total);
      return res.status(200).json({
        sucesso: true,
        mensagem: "Lista de agendamentos",
        ndados: dados.length,
        dados,
      });
    } catch (error) {
      return res.status(500).json({
        sucesso: false,
        mensagem: "Erro ao buscar agendamentos",
        dados: error.message,
      });
    }
  },
};
