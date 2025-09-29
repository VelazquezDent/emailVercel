const express = require("express");
const sendEmail = require("./api/send-email");

const app = express();
app.use(express.json());

// Simula el endpoint de Vercel
app.post("/api/send-email", (req, res) => sendEmail(req, res));

app.listen(3000, () => {
  console.log("Servidor local en http://localhost:3000 🚀");
});
