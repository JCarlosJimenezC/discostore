import { beforeEach } from "vitest";
import { db } from "../data/db.js";

const SEED = {
  titulo: "Thriller",
  artista: "Michael Jackson",
  genero: "Pop",
  anio: 1982,
  sello: "Epic",
  pistas: 9,
  imagen: "thriller.avif",
  slug: "thriller",
  resumen: "El album mas vendido de la historia.",
  descripcion: "Album de Michael Jackson que redefinio la musica pop de los anos 80."
};

function resetDb() {
  db.exec(`
    CREATE TABLE IF NOT EXISTS albumes (
      id          INTEGER PRIMARY KEY AUTOINCREMENT,
      titulo      TEXT    NOT NULL,
      artista     TEXT    NOT NULL,
      genero      TEXT    NOT NULL,
      anio        INTEGER NOT NULL,
      sello       TEXT    NOT NULL,
      pistas      INTEGER NOT NULL,
      imagen      TEXT    NOT NULL,
      slug        TEXT    NOT NULL UNIQUE,
      resumen     TEXT    NOT NULL,
      descripcion TEXT    NOT NULL
    )
  `);
  db.exec("DELETE FROM albumes");
  db.prepare(`
    INSERT INTO albumes
      (titulo, artista, genero, anio, sello, pistas, imagen, slug, resumen, descripcion)
    VALUES
      (@titulo, @artista, @genero, @anio, @sello, @pistas, @imagen, @slug, @resumen, @descripcion)
  `).run(SEED);
}

beforeEach(() => {
  resetDb();
});
