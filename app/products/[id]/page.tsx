// app/products/[id]/page.tsx
import type { Metadata } from "next";
import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProduct, products } from "../../data/products";

export const instant = false;

// Reviews ships in its own chunk, fetched on demand below the fold.
const Reviews = dynamic(() => import("./Reviews"), {
  loading: () => <p className="reviews-loading">Loading reviews…</p>,
});

/** Pre-builds one static route per product at build time. */
export function generateStaticParams() {
  return products.map((product) => ({ id: product.id }));
}

/** Generates per-product title and description metadata for each route. */
export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const product = getProduct(id);

  if (!product) {
    return {
      title: "Product not found | ShipYard",
      description: "The requested ShipYard product could not be found.",
    };
  }

  return {
    title: `${product.name} | ShipYard`,
    description: product.tagline,
  };
}

/** Product detail page with optimized hero image and lazy-loaded reviews. */
export default async function ProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = getProduct(id);

  // If the id in the URL matches no product, show the 404 page.
  if (!product) {
    notFound();
  }

  return (
    <main className="container">
      <Link href="/" className="back-link">
        ← Back to catalog
      </Link>

      <article className="detail">
        <div className="detail-art" style={{ background: product.accent }}>
          <Image
            src={product.image}
            alt={product.name}
            width={640}
            height={480}
            preload={true}
            className="detail-img"
            sizes="(max-width: 768px) 100vw, 560px"
          />
        </div>
        <div className="detail-body">
          <span className="card-category">{product.category}</span>
          <h1 className="detail-name">{product.name}</h1>
          <p className="detail-tagline">{product.tagline}</p>
          <span className="detail-price">${product.price}</span>
          <p className="detail-desc">{product.description}</p>

          <h2 className="detail-specs-title">Specs</h2>
          <ul className="detail-specs">
            {product.specs.map((spec) => (
              <li key={spec}>{spec}</li>
            ))}
          </ul>
        </div>
      </article>

      <Reviews productId={product.id} productName={product.name} />
    </main>
  );
}