import "../css/Cart.css";
import { useCart } from "../context/CartContext";

export function Cart() {
  const {
    cartItems,
    removeFromCart,
    addToCart,
    decrementQuantity,
    setQuantity,
  } = useCart();

  if (cartItems.length === 0) {
    return <h1>Cart is empty</h1>;
  }
  return (
    <div className="main">
      {cartItems.map((item) => (
        <div key={item.id} className="cartItem">
          <img
            src={item.image}
            alt={item.name}
            style={item.id === 2 ? { transform: "scaleX(-1)" } : {}}
          />
          <div className="name">{item.name}</div>
          <div className="pricePerProduct">${item.price.toFixed(2)}</div>
          <div
            style={{
              display: "flex",
              gap: "5px",
              alignItems: "center",
              fontSize: "1em",
            }}
          >
            <button
              className="decrease-increase-quantity"
              onClick={() => {
                decrementQuantity(item.id);
              }}
            >
              -
            </button>
            <input
              type="text"
              value={item.quantity}
              onChange={(e) => {
                const newQuantity = parseInt(e.target.value) || 1;
                setQuantity(item.id, newQuantity);
              }}
            />
            <button
              className="decrease-increase-quantity"
              style={{ height: "32px" }}
              onClick={() => {
                addToCart(item);
                if (item.quantity >= 98) item.quantity = 98;
              }}
            >
              +
            </button>
          </div>
          <div className="totalPrice">
            Price: ${(item.price * item.quantity).toFixed(2)}
          </div>
          <button
            onClick={() => removeFromCart(item.id)}
            className="removeFromCartBTN"
          >
            Remove Product
          </button>
        </div>
      ))}
    </div>
  );
}
