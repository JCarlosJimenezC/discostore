import * as db from "../data/albumes.js";

export const getByGenero = (req, res) => {
  const results = db.getByGenero(req.params.genero);
  if (!results.length) return res.status(404).json({ error: "No se encontraron albumes para ese genero" });
  res.json(results);
};
