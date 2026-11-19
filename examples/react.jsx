export function StockLabel({ stock }) {
  const available = stock > 0;
  return <span className="stock-label">{available ? 'In stock' : 'Sold out'}</span>;
}
