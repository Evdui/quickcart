import { useParams } from 'react-router-dom';
import ProductList from './ProductList';

function CategoryPage({ products, onAddToCart }) {
  const { category } = useParams();

  const filteredProducts = products.filter(
    p => p.category.toLowerCase() === category.toLowerCase()
  );

  return (
    <div>
      <h2>{category} Products</h2>

      {filteredProducts.length === 0 ? (
        <p>No products found</p>
      ) : (
        <ProductList
          products={filteredProducts}
          onAddToCart={onAddToCart}
        />
      )}
    </div>
  );
}

export default CategoryPage;