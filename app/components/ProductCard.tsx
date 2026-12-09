// app/components/ProductCard.tsx
import Image from "next/image";
import Link from "next/link";
import type { Product } from "../data/products";

/** Renders a single product card with an optimized, layout-shift-free image. */
export default function ProductCard({
  product,
  preload = false,
}: {
  product: Product;
  preload?: boolean;
}) {
  return (
    <Link href={`/products/${product.id}`} className="card">
      <div className="card-art" style={{ background: product.accent }}>
        <Image
          src={product.image}
          alt={product.name}
          width={460}
          height={345}
          preload={preload}
          className="card-img"
          sizes="(max-width: 560px) 100vw, 230px"
        />
      </div>
      <div className="card-body">
        <span className="card-category">{product.category}</span>
        <h2 className="card-name">{product.name}</h2>
        <p className="card-tagline">{product.tagline}</p>
        <span className="card-price">${product.price}</span>
      </div>
    </Link>
  );
}