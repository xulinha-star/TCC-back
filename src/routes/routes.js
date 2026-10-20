const express = require("express");
const router = express.Router();

const uploadImage = require("../middleware/uploadHelper.js");

// Middlewares configurados para as pastas dentro de public/
const uploadIdosos = uploadImage("idosos");
const uploadMedicamentos = uploadImage("medicamentos");
const uploadUsuarios = uploadImage("usuarios");

const agendamentosController = require("../controllers/agendamentos.js");

router.get("/agendamentos", agendamentosController.listarAgendamentos);
router.get("/agendamentos/pesquisa", agendamentosController.pesquisarAgendamentos); // query
router.post("/agendamentos", agendamentosController.cadastrarAgendamentos);
router.patch(
  "/agendamentos/:id_agendamento",
  agendamentosController.editarAgendamentos,
);
router.delete(
  "/agendamentos/:id_agendamento",
  agendamentosController.deletarAgendamentos,
);
router.get(
  "/agendamentos/:id_idoso",
  agendamentosController.buscarAgendamentoPorId,
);

const alertasController = require("../controllers/alertas.js");

router.get("/alertas", alertasController.listarAlertas);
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
router.get("/idosos/pesquisa", IdososController.pesquisarIdosos); // query
router.get("/idosos/:id_idoso", IdososController.buscarIdoso); // params
router.patch(
  "/idosos/:id_idoso/foto",
  uploadIdosos.single("img"),
  IdososController.enviarFotoIdoso,
);

const MedicamentosController = require("../controllers/medicamentos.js");

router.get("/medicamentos", MedicamentosController.listarMedicamentos);
router.get("/medicamentos/pesquisa", MedicamentosController.pesquisarMedicamentos); // query
router.patch(
  "/medicamentos/:id_medicamento/imagem",
  uploadMedicamentos.single("img"),
  MedicamentosController.enviarImagemMedicamento,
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
router.get("/login", UsuarioController.login); // query
router.get("/usuarios/:id_usuario", UsuarioController.buscarUsuario); // params
router.patch(
  "/usuarios/:id_usuario/foto",
  uploadUsuarios.single("img"),
  UsuarioController.enviarFotoUsuario,
);

const SuporteController = require("../controllers/suporte.js");

router.get("/suporte", SuporteController.listarSuporte); // query
router.post("/suporte", SuporteController.cadastrarSuporte);

module.exports = router;
