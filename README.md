# DiscoStore API

API REST para administrar el catálogo de álbumes de una tienda de música.

## Requisitos

- Node.js v22+
- pnpm

## Instalación

```bash
pnpm install
```

## Configuración

Copia `.env.example` a `.env` y ajusta los valores:

```bash
cp .env.example .env
```

Variables disponibles:

| Variable | Valor por defecto |
|----------|-------------------|
| `HOST`   | `localhost`       |
| `PORT`   | `3000`            |

## Poblar la base de datos

Los datos iniciales se encuentran en `data/albumes.json`. El seed crea la tabla en SQLite y carga ese archivo:

```bash
pnpm run seed
```

## Ejecutar el servidor

Modo desarrollo (recarga automática):

```bash
pnpm run dev
```

Modo producción:

```bash
pnpm start
```

El servidor estará disponible en `http://localhost:3000`.

## Endpoints

| Método   | Ruta               | Descripción                             |
|----------|--------------------|-----------------------------------------|
| `GET`    | `/`                | Información de la API                   |
| `GET`    | `/albumes`         | Lista todos los álbumes                 |
| `POST`   | `/albumes`         | Crea un nuevo álbum                     |
| `GET`    | `/album/:slug`     | Obtiene un álbum por su slug            |
| `PUT`    | `/album/:slug`     | Actualiza un álbum                      |
| `DELETE` | `/album/:slug`     | Elimina un álbum                        |
| `GET`    | `/genero/:genero`  | Slugs de los álbumes de ese género      |
| `GET`    | `/search/:text`    | Busca álbumes por texto                 |
| `GET`    | `/imagenes/*`      | Sirve las imágenes estáticas            |

## Códigos de respuesta

| Código | Significado                                          |
|--------|------------------------------------------------------|
| `200`  | Lectura exitosa o actualización (PUT) exitosa        |
| `201`  | POST creó un recurso (incluye cabecera `Location`)   |
| `204`  | DELETE exitoso, sin cuerpo en la respuesta           |
| `400`  | Validación del cuerpo (Zod) falló                    |
| `404`  | El recurso no existe                                 |
| `409`  | El slug del álbum ya existe                          |

## Estructura del álbum

```json
{
  "titulo": "Thriller",
  "artista": "Michael Jackson",
  "genero": "Pop",
  "anio": 1982,
  "sello": "Epic",
  "pistas": 9,
  "imagen": "thriller.avif",
  "resumen": "El album mas vendido de la historia.",
  "descripcion": "Album de Michael Jackson que redefinio la musica pop de los anos 80."
}
```

> El campo `slug` se genera automáticamente a partir del `titulo`.
