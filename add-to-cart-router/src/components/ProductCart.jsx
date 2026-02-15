function ProductCard({ product, cart, setCart }) {
  const itemInCart = cart.find(item => item.id === product.id);

  const addToCart = () => {
    setCart([...cart, { ...product, quantity: 1 }]);
  };

  const removeFromCart = () => {
    setCart(cart.filter(item => item.id !== product.id));
  };

  return (
    <div className="border p-4 rounded shadow">
      <img src={product.image} className="h-40 mx-auto" />
      <h2 className="font-bold mt-2">{product.title}</h2>
      <p className="text-sm">{product.description.slice(0, 60)}...</p>
      <p className="font-semibold mt-2">${product.price}</p>

      {itemInCart ? (
        <button
          onClick={removeFromCart}
          className="bg-red-500 text-white px-4 py-2 mt-2 w-full"
        >
          Remove from Cart
        </button>
      ) : (
        <button
          onClick={addToCart}
          className="bg-blue-500 text-white px-4 py-2 mt-2 w-full"
        >
          Add to Cart
        </button>
      )}
    </div>
  );
}

export default ProductCard;
