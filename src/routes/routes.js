const express = require("express");
const router = express.Router();

const loginController = require("../controllers/usuarios/login.js");

const agendamentosController = require("../controllers/agendamentos.js");
const listarAgendamentosController = require("../controllers/agendamentos/listarAgendamentos.js");

router.get(
  "/agendamentos/filtro",
  listarAgendamentosController.listarAgendamentos,
);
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

const alertasController = require("../controllers/alertas.js");
const listarAlertasController = require("../controllers/alertas/listarAlertas.js");

router.get("/login", loginController.login);

router.get("/alertas", alertasController.listarAlertas);
router.get("/alertas/filtro", listarAlertasController.listarAlertas);
router.post("/alertas", alertasController.cadastrarAlertas);
router.patch("/alertas/:id_alerta", alertasController.editarAlertas);
router.delete("/alertas/:id_alerta", alertasController.deletarAlertas);

const DispensadoresController = require("../controllers/dispensadores.js");

router.get("/dispensadores", DispensadoresController.listarDispensadores);
router.post("/dispensadores", DispensadoresController.cadastrarDispensadores);
router.patch(
  "/dispensadores/:id_dispensador",
  DispensadoresController.editarDispensadores,
);
router.delete(
  "/dispensadores/:id_dispensador",
  DispensadoresController.deletarDispensadores,
);

const IdososController = require("../controllers/idosos.js");

router.get("/idosos", IdososController.listarIdosos);
router.post("/idosos", IdososController.cadastrarIdosos);
router.patch("/idosos/:id_idoso", IdososController.editarIdosos);
router.delete("/idosos/:id_idoso", IdososController.deletarIdosos);

const MedicamentosController = require("../controllers/medicamentos.js");
const listarMedicamentosController = require("../controllers/medicamentos/listarMedicamentos.js");

router.get("/medicamentos", MedicamentosController.listarMedicamentos);
router.get(
  "/medicamentos/filtro",
  listarMedicamentosController.listarMedicamentos,
);
router.post("/medicamentos", MedicamentosController.cadastrarMedicamentos);
router.patch(
  "/medicamentos/:id_medicamento",
  MedicamentosController.editarMedicamentos,
);
router.delete(
  "/medicamentos/:id_medicamento",
  MedicamentosController.deletarMedicamentos,
);

const UsuarioController = require("../controllers/usuarios.js");

router.get("/usuarios", UsuarioController.listarUsuarios);
router.post("/usuarios", UsuarioController.cadastrarUsuarios);
router.patch("/usuarios/:id_usuario", UsuarioController.editarUsuarios);
router.delete("/usuarios/:id_usuario", UsuarioController.deletarUsuarios);

module.exports = router;
