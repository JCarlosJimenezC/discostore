import * as db from "../data/albumes.js";
import schema from "./album.schema.js";

const generateSlug = (titulo) =>
  titulo
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/\s+/g, "-")
    .replace(/[^a-z0-9-]/g, "");

export const getAll = (req, res) => {
  const results = db.getAll();
  res.json(results);
};

export const create = (req, res) => {
  const parsed = schema.safeParse(req.body);
  if (!parsed.success) {
    const error = parsed.error.issues[0].message ?? "Datos invalidos";
    return res.status(400).json({ error });
  }
  const slug = generateSlug(parsed.data.titulo);
  const existing = db.getBySlug(slug);
  if (existing) return res.status(409).json({ error: "El slug ya existe" });
  const album = db.create({ ...parsed.data, slug });
  res.status(201).location(`/album/${slug}`).json(album);
};
