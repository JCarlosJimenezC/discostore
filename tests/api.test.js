import { describe, it, expect } from "vitest";
import request from "supertest";
import app from "../app.js";

const SEED_SLUG = "thriller";

const VALID_ALBUM = {
  titulo: "Nevermind",
  artista: "Nirvana",
  genero: "Grunge",
  anio: 1991,
  sello: "DGC",
  pistas: 13,
  imagen: "nevermind.avif",
  resumen: "El album que llevo el grunge al mainstream.",
  descripcion: "Segundo album de estudio de Nirvana, publicado en 1991."
};

const UPDATED_BODY = {
  titulo: "Thriller Edicion Especial",
  artista: "Michael Jackson",
  genero: "Pop",
  anio: 1982,
  sello: "Epic",
  pistas: 10,
  imagen: "thriller.avif",
  resumen: "Edicion remasterizada del album mas vendido.",
  descripcion: "Version remasterizada con pistas adicionales del clasico de Michael Jackson."
};

// ─── GET /albumes ────────────────────────────────────────────────────────────

describe("GET /albumes", () => {
  it("retorna 200 y un arreglo que contiene el slug sembrado", async () => {
    const res = await request(app).get("/albumes");

    expect(res.status).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
    expect(res.body.some((a) => a.slug === SEED_SLUG)).toBe(true);
  });
});

// ─── GET /album/:slug ────────────────────────────────────────────────────────

describe("GET /album/:slug", () => {
  it("retorna 200 y el objeto del album para un slug existente", async () => {
    const res = await request(app).get(`/album/${SEED_SLUG}`);

    expect(res.status).toBe(200);
    expect(res.body).toMatchObject({ slug: SEED_SLUG });
  });

  it("retorna 404 en JSON para un slug inexistente", async () => {
    const res = await request(app).get("/album/no-existe");

    expect(res.status).toBe(404);
    expect(res.body).toHaveProperty("error");
  });
});

// ─── GET /search/:text ───────────────────────────────────────────────────────

describe("GET /search/:text", () => {
  it("retorna 400 en JSON cuando el texto tiene menos de 3 caracteres", async () => {
    const res = await request(app).get("/search/ab");

    expect(res.status).toBe(400);
    expect(res.body).toHaveProperty("error");
  });
});

// ─── POST /albumes ───────────────────────────────────────────────────────────

describe("POST /albumes", () => {
  it("retorna 201, cabecera Location y el objeto creado con cuerpo valido", async () => {
    const res = await request(app).post("/albumes").send(VALID_ALBUM);

    expect(res.status).toBe(201);
    expect(res.headers).toHaveProperty("location");
    expect(res.body).toMatchObject({ titulo: VALID_ALBUM.titulo });
  });

  it("retorna 400 en JSON con cuerpo invalido", async () => {
    const res = await request(app).post("/albumes").send({ titulo: "Solo titulo" });

    expect(res.status).toBe(400);
    expect(res.body).toHaveProperty("error");
  });

  it("retorna 409 en JSON con slug duplicado", async () => {
    const res = await request(app)
      .post("/albumes")
      .send({ ...VALID_ALBUM, titulo: "Thriller" });

    expect(res.status).toBe(409);
    expect(res.body).toHaveProperty("error");
  });
});

// ─── PUT /album/:slug ────────────────────────────────────────────────────────

describe("PUT /album/:slug", () => {
  it("retorna 200 y el objeto actualizado para slug existente con cuerpo valido", async () => {
    const res = await request(app)
      .put(`/album/${SEED_SLUG}`)
      .send(UPDATED_BODY);

    expect(res.status).toBe(200);
    expect(res.body).toMatchObject({ slug: SEED_SLUG, pistas: UPDATED_BODY.pistas });
  });

  it("retorna 404 en JSON para slug inexistente", async () => {
    const res = await request(app).put("/album/no-existe").send(UPDATED_BODY);

    expect(res.status).toBe(404);
    expect(res.body).toHaveProperty("error");
  });
});

// ─── DELETE /album/:slug ─────────────────────────────────────────────────────

describe("DELETE /album/:slug", () => {
  it("retorna 204 sin cuerpo para un slug existente", async () => {
    const res = await request(app).delete(`/album/${SEED_SLUG}`);

    expect(res.status).toBe(204);
    expect(res.text).toBe("");
  });

  it("retorna 404 en JSON para un slug inexistente", async () => {
    const res = await request(app).delete("/album/no-existe");

    expect(res.status).toBe(404);
    expect(res.body).toHaveProperty("error");
  });
});
