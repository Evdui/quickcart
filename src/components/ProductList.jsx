import ProductCard from './ProductCard';
import '../styles/ProductList.css';

function ProductList({ products }) {
  return (
    <div>
      <h2>Our Products</h2>

      <div className="grid">
        {products.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </div>
  );
}

export default ProductList;