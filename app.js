const express = require("express");
const app = express();
const youtubersRoutes = require("./routes/youtubers");

// Middleware per leggere il corpo delle richieste in JSON
app.use(express.json());

// Rotte
app.use("/api/youtubers", youtubersRoutes);

const PORT = 3000;
app.listen(PORT, () => {
  console.log(` Endpoint: http://localhost:${PORT}/api/youtubers`);
});