const express = require("express");

const app = express();

const PORT = 3000;

// Endpoint hola
app.get("/hola", (req, res) => {
    res.send("¡Bienvenido a la API de estudiantes!");
});

// Endpoint saludo
app.get("/saludo", (req, res) => {

    const nombre = req.query.nombre;

    if (!nombre) {
        return res.send("Debe de ingresar el nombre del estudiante.");
    }

    res.send(`Hola ${nombre}`);
});
    // Endpoint universidad
app.get("/universidad", (req, res) => {
    res.send("Bienvenido al curso Desarrollo con Plataformas Abiertas - Universidad Florencio del Castillo");
});
    // Endpoint fecha
app.get("/fecha", (req, res) => {

    const hoy = new Date();

    res.send(`La fecha y hora actual es: ${hoy}`);

});

app.listen(PORT, () => {
    console.log(`Servidor ejecutándose en http://localhost:${PORT}`);
});