const express = require("express");
const app= express();
require("dotenv").config();



const rotasEventos= require("./routes/eventos");

app.use(express.json());


// =====================
// Rotas principais
// =====================
app.use("/eventos",rotasEventos);

// =====================
// Servidor
// =====================

const porta = process.env.PORT || 3000;

app.listen(porta, "127.0.0.1", () => {
  console.log("✅ Servidor rodando em http://127.0.0.1:3000");
});
