const ProductCard = ({ Product, cart, setCart }) => {
  const addToCart = () => {
    const exist = cart.find((item) => item.id === Product.id);

    if (exist) {
      
      const updatedCart = cart.map((item) =>
        item.id === Product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      );
      setCart(updatedCart);
    } else {
     
      setCart([...cart, { ...Product, quantity: 1 }]);
    }
  };

  return (
    <div>
      <h3>{Product.name}</h3>
      <p>₹{Product.price}</p>
      <p>{Product.category}</p>

      <button onClick={addToCart}>Add to Cart</button>

      <hr />
    </div>
  );
};

export default ProductCard;