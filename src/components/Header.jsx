import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import '../styles/Header.css';

function Header({ searchTerm, onSearchChange }) {
  const { getTotalItems, toggleCart } = useCart();

  return (
    <header className="header">
      <div className="header-content">

        <h1>
          <Link to="/">🛒 QuickCart</Link>
        </h1>

        <nav className="nav">
          <Link to="/">Home</Link>
          <Link to="/category/Electronics">Electronics</Link>
          <Link to="/category/Accessories">Accessories</Link>
          <Link to="/category/Home">Home</Link>
          <Link to="/category/Sports">Sports</Link>
          <Link to="/cart">Cart</Link>
        </nav>

        <input
          type="text"
          placeholder="Search products..."
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
        />

        <button onClick={toggleCart}>
          🛒 {getTotalItems()}
        </button>

      </div>
    </header>
  );
}

export default Header;