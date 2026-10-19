const express = require("express");
const cors = require("cors");
const routes = require("./src/routes/routes.js");

const app = express();

// expõe o X-Total-Count para o front conseguir ler o total da paginação
app.use(cors({ exposedHeaders: ["X-Total-Count"] }));
app.use(express.json());
app.use(routes);

app.get("/", (req, res) => {
  res.send("Back-end do MONI funcionando!");
});

const PORT = 3000;

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});
