"use client";
import type { Product } from "../data";
import { useCart } from "./cart";

// @uxid benchmarks/server-components-payload/app/src/components/related::RelatedProducts
export function RelatedProducts({ products }: { products: Product[] }) {
  const cart = useCart();
  return (
    <ul>
      {products.map((product) => (
        <li key={product.id}>
          <a /* @uxid benchmarks/server-components-payload/app/src/components/related::RelatedProducts.link */ href={product.href}>{product.name}</a> {`$${product.price}`}{" "}
          <button /* @uxid benchmarks/server-components-payload/app/src/components/related::RelatedProducts.button */ type="button" onClick={() => cart.add(product.id)}>
            Add
          </button>
        </li>
      ))}
    </ul>
  );
}
