import inventory from './example.json' with { type: 'json' };

/** Returns the labels for products that are in stock. */
export function activeProducts(products = inventory.catalog) {
  return products
    .filter(({ stock }) => stock > 0)
    .map(({ label, stock }) => `${label}: ${stock}`);
}

export default activeProducts;
