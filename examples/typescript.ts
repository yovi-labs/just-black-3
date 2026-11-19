export interface Product {
  id: string;
  label: string;
  stock: number;
}

export class Catalog {
  constructor(private readonly products: readonly Product[]) {}

  findAvailable(minimum = 1): Product[] {
    return this.products.filter((product) => product.stock >= minimum);
  }
}

export const feature: Product = {
  id: 'desk',
  label: 'Standing desk',
  stock: 12,
};
