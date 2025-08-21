const express = require("express");
const app = express();

app.get("/", (req, res) => {
  res.send("Hola Mundo desde DevOps CI/CD 🚀");
});

// Solo iniciar el servidor si ejecutamos el archivo directamente
if (require.main === module) {
  const port = 3000;
  app.listen(port, () => {
    console.log(`Servidor corriendo en http://localhost:${port}`);
  });
}

module.exports = app; // para usar en los tests
