import { safeParse } from "valibot";
import axios from "axios";
import {
  DraftProductSchema,
  ProductSchema,
  ProductsSchema,
  type Product,
} from "../types";
import { toBoolean } from "../utils";

type ProductData = {
  [k: string]: any;
};

export async function AddProduct(data: ProductData) {
  try {
    const result = safeParse(DraftProductSchema, {
      name: data.name,
      price: data.price,
    });

    if (result.success) {
      const url = `${import.meta.env.VITE_API_URL}/api/products`;
      await axios.post(url, {
        name: result.output.name,
        price: result.output.price,
      });
    } else {
      console.log(result.issues);
    }
  } catch (error) {
    console.log(error);
  }
}

export async function getProducts() {
  const url = `${import.meta.env.VITE_API_URL}/api/products`;
  const { data } = await axios.get(url);

  const result = safeParse(ProductsSchema, data.data);

  if (!result.success) {
    console.error(result.issues);
    throw new Error("Respuesta de productos inválida");
  }

  return result.output;
}

export async function getProductById(id: Product["id"]) {
  const url = `${import.meta.env.VITE_API_URL}/api/products/${id}`;
  const { data } = await axios.get(url);

  const result = safeParse(ProductSchema, data.data);

  if (!result.success) {
    console.error(result.issues);
    throw new Error("Respuesta de productos inválida");
  }

  return result.output;
}

export async function UpdateProduct(data: ProductData, id: Product["id"]) {
  try {
    const result = safeParse(ProductSchema, {
      id,
      name: data.name,
      price: data.price,
      availability: toBoolean(data.availability.toString()),
    });

    if (result.success) {
      const url = `${import.meta.env.VITE_API_URL}/api/products/${id}`;
      await axios.put(url, result.output);
    } else {
      console.log(result.issues);
    }
  } catch (error) {
    console.log(error);
  }
}

export async function deleteProduct(id: Product["id"]) {
  try {
    const url = `${import.meta.env.VITE_API_URL}/api/products/${id}`;
    await axios.delete(url);
  } catch (error) {
    console.log(error);
  }
}

export async function updateProductAvailability(id: Product["id"]) {
  try {
    const url = `${import.meta.env.VITE_API_URL}/api/products/${id}`;
    await axios.patch(url);
  } catch (error) {
    console.log(error);
  }
}
