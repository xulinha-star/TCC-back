const express = require("express");
const router = express.Router();

const agendamentosController = require("../controllers/AGENDAMNETOS");

router.get("/agendamentos", agendamentosController.getAgendamentos);

module.exports = router;
