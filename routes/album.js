import * as db from "../data/albumes.js";
import schema from "./album.schema.js";

export const getBySlug = (req, res) => {
  const result = db.getBySlug(req.params.slug);
  if (!result) return res.status(404).json({ error: "Album no encontrado" });
  res.json(result);
};

export const update = (req, res) => {
  const existing = db.getBySlug(req.params.slug);
  if (!existing) return res.status(404).json({ error: "Album no encontrado" });
  const parsed = schema.safeParse(req.body);
  if (!parsed.success) {
    const error = parsed.error.issues[0].message ?? "Datos invalidos";
    return res.status(400).json({ error });
  }
  const album = db.update(req.params.slug, parsed.data);
  res.json(album);
};

export const remove = (req, res) => {
  const existing = db.getBySlug(req.params.slug);
  if (!existing) return res.status(404).json({ error: "Album no encontrado" });
  db.remove(req.params.slug);
  res.status(204).send();
};
