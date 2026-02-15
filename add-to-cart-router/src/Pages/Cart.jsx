function Cart({ cart, setCart }) {
  const increaseQty = (id) => {
    setCart(
      cart.map(item =>
        item.id === id ? { ...item, quantity: item.quantity + 1 } : item
      )
    );
  };

  const decreaseQty = (id) => {
    setCart(
      cart.map(item =>
        item.id === id && item.quantity > 1
          ? { ...item, quantity: item.quantity - 1 }
          : item
      )
    );
  };

  const removeItem = (id) => {
    setCart(cart.filter(item => item.id !== id));
  };

  const total = cart.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );

  const discount = total * 0.1;
  const finalPrice = total - discount;

  return (
    <div className="p-6">
      {cart.map(item => (
        <div key={item.id} className="border p-4 mb-4">
          <h2>{item.title}</h2>
          <p>Price: ${item.price}</p>
          <p>Quantity: {item.quantity}</p>
          <p>Total: ${(item.price * item.quantity).toFixed(2)}</p>

          <div className="flex gap-2 mt-2">
            <button onClick={() => increaseQty(item.id)} className="bg-green-500 px-3 text-white">+</button>
            <button onClick={() => decreaseQty(item.id)} className="bg-yellow-500 px-3 text-white">-</button>
            <button onClick={() => removeItem(item.id)} className="bg-red-500 px-3 text-white">Remove</button>
          </div>
        </div>
      ))}

      <h2 className="text-xl font-bold">Total: ${total.toFixed(2)}</h2>
      <h2 className="text-xl font-bold">Discount (10%): ${discount.toFixed(2)}</h2>
      <h2 className="text-2xl font-bold">Final Price: ${finalPrice.toFixed(2)}</h2>
    </div>
  );
}

export default Cart;
