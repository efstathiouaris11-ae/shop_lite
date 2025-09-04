import { PRODUCTS } from "../constants/products";

export function randomDelay() {
  const ms = 200 + Math.random() * 600; // 200–800ms
  return new Promise((res) => setTimeout(res, ms));
}

async function maybeFail() {
  if (Math.random() < 0.1) {
    throw new Error("Server error — please retry.");
  }
}

export async function fetchProducts(params: any) {
  await randomDelay();
  await maybeFail();
  const { q = "", category, inStock, sort = "newest" } = params || {};
  let list = PRODUCTS.slice();

  if (q) {
    const t = q.toLowerCase();
    list = list.filter((p: any) => p.title.toLowerCase().includes(t));
  }
  if (category && category !== "all") {
    list = list.filter((p: any) => p.category === category);
  }
  if (inStock) {
    list = list.filter((p: any) => p.inStock);
  }
  switch (sort) {
    case "price_asc":
      list.sort((a: any, b: any) => a.price - b.price);
      break;
    case "price_desc":
      list.sort((a: any, b: any) => b.price - a.price);
      break;
    case "rating_desc":
      list.sort((a: any, b: any) => b.rating - a.rating);
      break;
    case "newest":
    default:
      list.sort((a: any, b: any) => (a.id < b.id ? 1 : -1));
  }
  return list;
}

export async function fetchProduct(id: any) {
  await randomDelay();
  await maybeFail();
  const p = PRODUCTS.find((p) => p.id === id);
  if (!p) throw new Error("Not found");
  return p;
}
