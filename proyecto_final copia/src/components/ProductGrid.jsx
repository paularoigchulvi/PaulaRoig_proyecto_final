import { items } from "../data/items";
import { ProductCard } from "./ProductCard";
import '../components/ProductGrid.css';

export function ProductGrid({ view }) {
  return (
    <section className={`product-grid ${view}`}>
      {items.map((item) => (
        <ProductCard 
          key={item.id} 
          item={item} 
        />
      ))}
    </section>
  );
}
