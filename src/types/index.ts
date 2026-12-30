import {
  boolean,
  number,
  object,
  string,
  array,
  pipe,
  union,
  toNumber,
  trim,
  nonEmpty,
  type InferOutput,
} from "valibot";

// Acepta string (inputs de formulario) o number, y siempre devuelve number.
// Un valor no numérico produce NaN, que number() rechaza.
// nonEmpty() evita que "" o "  " se conviertan silenciosamente en 0.
const PriceSchema = pipe(
  union([pipe(string(), trim(), nonEmpty()), number()]),
  toNumber(),
  number()
);

export const DraftProductSchema = object({
  name: string(),
  price: PriceSchema,
});

export const ProductSchema = object({
  id: number(),
  name: string(),
  price: PriceSchema,
  availability: boolean(),
});

export const ProductsSchema = array(ProductSchema);
export type Product = InferOutput<typeof ProductSchema>;
