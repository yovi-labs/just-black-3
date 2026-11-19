import type { Product } from './typescript';

type ProductCardProps = {
  product: Product;
  onSelect: (id: string) => void;
};

/** A product card with a stock indicator. */
export function ProductCard({ product, onSelect }: ProductCardProps) {
  const inStock = product.stock > 0;

  return (
    <article className="product-card">
      <h2>{product.label}</h2>
      <p>Stock available: {product.stock}</p>
      {inStock && (
        <button onClick={() => onSelect(product.id)}>
          View product
        </button>
      )}
    </article>
  );
}
