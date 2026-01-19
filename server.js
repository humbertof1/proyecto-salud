const express = require("express");
const app = express();
const PORT = 3000;

// Middleware para leer JSON
app.use(express.json());

// Servir archivos del front-end
app.use(express.static("public"));

// Ruta de prueba
app.get("/api/saludo", (req, res) => {
    res.json({ mensaje: "Servidor funcionando correctamente" });
});

// Iniciar servidor
app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
