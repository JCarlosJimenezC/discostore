import { z } from "zod";

const schema = z.object({
  titulo: z.string().trim().nonempty("El titulo es requerido"),
  artista: z.string().trim().nonempty("El artista es requerido"),
  genero: z.string().trim().nonempty("El genero es requerido"),
  anio: z.number().int().min(1900, "Anio invalido").max(2100, "Anio invalido"),
  sello: z.string().trim().nonempty("El sello es requerido"),
  pistas: z.number().int().positive("Las pistas deben ser un numero positivo"),
  imagen: z.string().trim().nonempty("La imagen es requerida"),
  resumen: z.string().trim().nonempty("El resumen es requerido"),
  descripcion: z.string().trim().nonempty("La descripcion es requerida")
});

export default schema;
