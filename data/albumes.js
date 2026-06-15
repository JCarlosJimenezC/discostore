import { DatabaseSync } from "node:sqlite";
import { cwd } from "node:process";

const db = new DatabaseSync(`${cwd()}/data/albumes.db`);

export const getAll = () => {
  const query = db.prepare("SELECT * FROM albumes");
  return query.all();
};

export const getBySlug = (slug) => {
  const query = db.prepare("SELECT * FROM albumes WHERE slug = ?");
  return query.get(slug);
};

export const getByGenero = (genero) => {
  const query = db.prepare("SELECT slug FROM albumes WHERE LOWER(genero) = LOWER(?)");
  return query.all(genero).map((item) => item.slug);
};

export const search = (text) => {
  const query = db.prepare(`
    SELECT * FROM albumes
    WHERE LOWER(titulo)      LIKE ?
       OR LOWER(artista)     LIKE ?
       OR LOWER(genero)      LIKE ?
       OR LOWER(descripcion) LIKE ?
  `);
  const term = `%${text}%`;
  return query.all(term, term, term, term);
};

export const create = (album) => {
  const stmt = db.prepare(`
    INSERT INTO albumes
      (titulo, artista, genero, anio, sello, pistas, imagen, slug, resumen, descripcion)
    VALUES
      (@titulo, @artista, @genero, @anio, @sello, @pistas, @imagen, @slug, @resumen, @descripcion)
  `);
  stmt.run(album);
  return getBySlug(album.slug);
};

export const update = (slug, album) => {
  const stmt = db.prepare(`
    UPDATE albumes
    SET titulo = @titulo, artista = @artista, genero = @genero, anio = @anio,
        sello = @sello, pistas = @pistas, imagen = @imagen,
        resumen = @resumen, descripcion = @descripcion
    WHERE slug = @slug
  `);
  stmt.run({ ...album, slug });
  return getBySlug(slug);
};

export const remove = (slug) => {
  const stmt = db.prepare("DELETE FROM albumes WHERE slug = ?");
  stmt.run(slug);
};
