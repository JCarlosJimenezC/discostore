import { DatabaseSync } from "node:sqlite";
import { cwd } from "node:process";

const db = new DatabaseSync(`${cwd()}/data/albumes.db`);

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

const albumes = [
  {
    titulo: "Thriller",
    artista: "Michael Jackson",
    genero: "Pop",
    anio: 1982,
    sello: "Epic",
    pistas: 9,
    imagen: "thriller.avif",
    slug: "thriller",
    resumen: "El album mas vendido de la historia.",
    descripcion: "Album de Michael Jackson que redefinio la musica pop de los anos 80 con exitos como Billie Jean, Beat It y Thriller."
  },
  {
    titulo: "Back in Black",
    artista: "AC/DC",
    genero: "Rock",
    anio: 1980,
    sello: "Atlantic",
    pistas: 10,
    imagen: "back-in-black.avif",
    slug: "back-in-black",
    resumen: "Uno de los discos mas exitosos del hard rock.",
    descripcion: "Album lanzado como homenaje al fallecido vocalista Bon Scott y primero con Brian Johnson. Incluye Hells Bells y Back in Black."
  },
  {
    titulo: "Abbey Road",
    artista: "The Beatles",
    genero: "Rock",
    anio: 1969,
    sello: "Apple",
    pistas: 17,
    imagen: "abbey-road.avif",
    slug: "abbey-road",
    resumen: "Uno de los trabajos mas emblematicos de The Beatles.",
    descripcion: "Album reconocido por su iconica portada y canciones como Come Together y Here Comes the Sun."
  },
  {
    titulo: "Hotel California",
    artista: "Eagles",
    genero: "Rock",
    anio: 1976,
    sello: "Asylum",
    pistas: 9,
    imagen: "hotel-california.avif",
    slug: "hotel-california",
    resumen: "Clasico del rock estadounidense de los anos 70.",
    descripcion: "Album que contiene la famosa cancion Hotel California y que consolido a Eagles como una de las bandas mas importantes de la epoca."
  },
  {
    titulo: "Rumours",
    artista: "Fleetwood Mac",
    genero: "Rock",
    anio: 1977,
    sello: "Warner Bros.",
    pistas: 11,
    imagen: "rumours.avif",
    slug: "rumours",
    resumen: "Uno de los albumes mas vendidos de todos los tiempos.",
    descripcion: "Grabado durante conflictos internos de la banda, incluye exitos como Dreams, Go Your Own Way y The Chain."
  },
  {
    titulo: "Nevermind",
    artista: "Nirvana",
    genero: "Grunge",
    anio: 1991,
    sello: "DGC",
    pistas: 13,
    imagen: "nevermind.avif",
    slug: "nevermind",
    resumen: "Album que llevo el grunge al publico masivo.",
    descripcion: "Liderado por Kurt Cobain, incluye Smells Like Teen Spirit y revoluciono la musica alternativa de los anos 90."
  }
];

const insert = db.prepare(`
  INSERT OR REPLACE INTO albumes
    (titulo, artista, genero, anio, sello, pistas, imagen, slug, resumen, descripcion)
  VALUES
    (@titulo, @artista, @genero, @anio, @sello, @pistas, @imagen, @slug, @resumen, @descripcion)
`);

for (const album of albumes) {
  insert.run(album);
}

console.log(`Base de datos creada con ${albumes.length} albumes.`);
