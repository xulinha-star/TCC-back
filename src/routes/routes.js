const express = require("express");
const router = express.Router();

const agendamentosController = require("../controllers/AGENDAMNETOS.js");

router.get("/agendamentos", agendamentosController.listarAgendamentos);
router.post("/agendamentos", agendamentosController.cadastrarAgendamentos);
router.patch("/agendamentos", agendamentosController.editarAgendamentos);
router.delete("/agendamentos", agendamentosController.deletarAgendamentos);

module.exports = router;
