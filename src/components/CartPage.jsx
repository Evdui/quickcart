import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

function CartPage() {
  const {
    cart,
    updateQuantity,
    removeFromCart
  } = useCart();

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <div>
      <h1>Shopping Cart</h1>

      {cart.length === 0 ? (
        <div>
          <p>Your cart is empty</p>
          <Link to="/">Continue Shopping</Link>
        </div>
      ) : (
        <div>

          {cart.map(item => (
            <div key={item.id}>
              <h4>{item.name}</h4>
              <p>${item.price}</p>

              <button onClick={() => updateQuantity(item.id, item.quantity - 1)}>-</button>
              <span>{item.quantity}</span>
              <button onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</button>

              <button onClick={() => removeFromCart(item.id)}>Remove</button>
            </div>
          ))}

          <h2>Total: ${total.toFixed(2)}</h2>

        </div>
      )}
    </div>
  );
}

export default CartPage;