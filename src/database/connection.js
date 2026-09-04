const mysql = require("mysql2");

const db = mysql.createConnection({
  host: process.env.BD_SERVIDOR,
  user: process.env.BD_USUARIO,
  password: process.env.BD_SENHA,
  database: process.env.BD_BANCO,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});

let pool;

const initializedate = async () => {
  try {
    pool = mysql.createPool(config);

    const connection = await pool.getConnection();
    console.log("Conexão MySQL estabelecida com sucesso!");
    connection.release();
  } catch (error) {
    console.error("Erro ao conectar ao MySQL:", error.message);
    process.exit(1);
  }
};

initializedate();

module.exports = pool;

db.connect((err) => {
  if (err) {
    console.error("Erro ao conectar ao MySQL:", err);
    return;
  }

  console.log("MySQL conectado com sucesso!");
});
initializedate();
module.exports = db;
