import express from "express";
import { getAll, create } from "./routes/albumes.js";
import { getBySlug, update, remove } from "./routes/album.js";
import { getByGenero } from "./routes/genero.js";
import { search } from "./routes/search.js";

const app = express();
const HOST = process.env.HOST ?? "localhost";
const PORT = process.env.PORT ?? 3000;

app.use(express.json());

app.get("/", (req, res) => {
  res.json({ name: "DiscoStore API", version: "1.0" });
});

app.get("/albumes", getAll);
app.post("/albumes", create);
app.get("/album/:slug", getBySlug);
app.put("/album/:slug", update);
app.delete("/album/:slug", remove);
app.get("/genero/:genero", getByGenero);
app.get("/search/:text", search);

app.use("/imagenes", express.static("public/imagenes"));
app.use(express.static("public"));

app.use((req, res) => {
  res.status(404).json({ error: "Ruta no encontrada" });
});

app.listen(PORT, HOST, () => {
  console.log(`Server at http://${HOST}:${PORT}/`);
});
