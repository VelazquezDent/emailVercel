const nodemailer = require("nodemailer");

// Para pruebas locales: cargar dotenv
if (process.env.NODE_ENV !== "production") {
  require("dotenv").config();
}

module.exports = async (req, res) => {
  if (req.method !== "POST") {
    return res.status(405).json({ ok: false, error: "Método no permitido" });
  }

  // Seguridad con API Key
  const apiKey = req.headers["x-api-key"];
  if (process.env.EMAIL_API_SECRET && apiKey !== process.env.EMAIL_API_SECRET) {
    return res.status(403).json({ ok: false, error: "No autorizado" });
  }

  const { to, subject, html } = req.body;

  try {
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,              
      port: parseInt(process.env.SMTP_PORT, 10), 
      secure: process.env.SMTP_SECURE === "true",
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
      tls: { rejectUnauthorized: false },
    });

    const info = await transporter.sendMail({
      from: `"Consultorio Dental" <${process.env.SMTP_USER}>`,
      to,
      subject,
      html,
    });

    return res.status(200).json({ ok: true, id: info.messageId });
  } catch (error) {
    console.error("Error al enviar correo:", error);
    return res.status(500).json({ ok: false, error: error.message });
  }
};
