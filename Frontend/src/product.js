const addToCart = (productId) => {
  axios.post("/api/cart", { userId, productId, quantity: 1 })
    .then(res => console.log("Added to cart:", res.data));
};

<button onClick={() => addToCart(product._id)}>Add to Cart</button>
import axios from "axios";

const Product = ({ product }) => {
  const addToCart = async (productId) => {
    try {
      const userId = "paste_real_user_id_here"; 
      const res = await axios.post("http://localhost:6000/api/cart", {
        userId,
        productId,
        quantity: 1,
      });
      console.log("Added to cart:", res.data);
      alert("Product added to cart!");
    } catch (err) {
      console.error(err);
      alert("Failed to add to cart");
    }
  };

  return (
    <div className="product-card">
      <h3>{product.name}</h3>
      <p>₹{product.price}</p>
      <button onClick={() => addToCart(product._id)}>Add to Cart</button>
    </div>
  );
};

export default Product;
