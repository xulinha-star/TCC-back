require("dotenv").config();

const express = require("express");
const cors = require("cors");
const multer = require("multer");
const routes = require("./src/routes/routes.js");

const app = express();

// expõe o X-Total-Count para o front conseguir ler o total da paginação
app.use(cors({ exposedHeaders: ["X-Total-Count"] }));
app.use(express.json());
app.use(routes);

// tornar a pasta public acessível externamente
app.use("/public", express.static("public"));

app.get("/", (req, res) => {
  res.send("Back-end do MONI funcionando!");
});

// Erros do upload (formato inválido ou arquivo maior que 5MB) voltam em JSON
app.use((error, req, res, next) => {
  if (error instanceof multer.MulterError || error.message.startsWith("Formato de imagem")) {
    return res.status(400).json({
      sucesso: false,
      mensagem:
        error.code === "LIMIT_FILE_SIZE"
          ? "Imagem muito grande! O limite é 5MB."
          : error.message,
      dados: null,
    });
  }
  return res.status(500).json({
    sucesso: false,
    mensagem: "Erro na requisição.",
    dados: error.message,
  });
});

const PORT = 3000;

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});
