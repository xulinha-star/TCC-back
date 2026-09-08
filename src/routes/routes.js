const express = require("express");
const router = express.Router();

const agendamentosController = require("../controllers/AGENDAMNETOS.js");

router.get("/agendamentos", agendamentosController.listarAgendamentos);
router.post("/agendamentos", agendamentosController.cadastrarAgendamentos);
router.patch(
  "/agendamentos/:id_agendamento",
  agendamentosController.editarAgendamentos,
);
router.delete(
  "/agendamentos/:id_agendamento",
  agendamentosController.deletarAgendamentos,
);

const agendamentosController = require("../controllers/ALERTAS.js");

router.get("/alertas", alertasController.listarALlertas);
router.post("/alertas", alertasController.cadastrarAlertas);
router.patch("/alertas/:id_alerta", alertasController.editarAlertas);
router.delete("/alertas/:id_alerta", alertasController.deletarAlertas);

module.exports = router;
