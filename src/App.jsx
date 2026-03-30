import { useState, useEffect } from 'react';

function App() {
  // Products available
  const products = [
    { id: 1, name: 'Apple', price: 2.5 },
    { id: 2, name: 'Banana', price: 1.5 },
    { id: 3, name: 'Orange', price: 3.0 }
  ];

  // State
  const [cart, setCart] = useState([]);
  const [total, setTotal] = useState(0);
  const [count, setCount] = useState(0);

  // Calculate total when cart changes
  useEffect(() => {
    let price = 0;
    let items = 0;

    cart.forEach(item => {
      price += item.price * item.quantity;
      items += item.quantity;
    });

    setTotal(price);
    setCount(items);
  }, [cart]);

  // Add to cart
  const addItem = (product) => {
    const exists = cart.find(item => item.id === product.id);

    if (exists) {
      setCart(cart.map(item =>
        item.id === product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      ));
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
    }
  };

  // Remove from cart
  const removeItem = (id) => {
    setCart(cart.filter(item => item.id !== id));
  };

  // Update quantity
  const updateQty = (id, qty) => {
    if (qty <= 0) {
      removeItem(id);
    } else {
      setCart(cart.map(item =>
        item.id === id ? { ...item, quantity: qty } : item
      ));
    }
  };

  return (
    <div>
      <h1>Shopping Cart ({count})</h1>

      <h2>Products</h2>
      {products.map(p => (
        <div key={p.id}>
          {p.name} - ${p.price}
          <button onClick={() => addItem(p)}>Add</button>
        </div>
      ))}

      <h2>Cart</h2>
      {cart.length === 0 ? (
        <p>Empty cart</p>
      ) : (
        <div>
          {cart.map(item => (
            <div key={item.id}>
              {item.name} - ${item.price} x
              <input
                type="number"
                value={item.quantity}
                onChange={(e) => updateQty(item.id, Number(e.target.value))}
              />
              = ${(item.price * item.quantity).toFixed(2)}
              <button onClick={() => removeItem(item.id)}>Remove</button>
            </div>
          ))}
          <h3>Total: ${total.toFixed(2)}</h3>
        </div>
      )}
    </div>
  );
}

export default App;