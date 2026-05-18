
const express = require('express');
const app = express();

// Servir archivos estáticos (tu HTML)
app.use(express.static('.'));

// Puerto de Heroku
const PORT = process.env.PORT || 3000;

// Arrancar servidor
app.listen(PORT, () => {
    console.log(`Servidor corriendo en puerto ${PORT}`);
})
