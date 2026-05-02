import { useState } from "react";
import axios from "axios";
import { formatCurrency } from "../../util/money";

function CartItems({ cartItem, loadCart }) {
  const [isEditing, setIsEditing] = useState(false);
  const [quantity, setQuantity] = useState(cartItem.quantity);

  const deleteCartItem = async () => {
    await axios.delete(`/api/cart-items/${cartItem.productId}`);
    await loadCart();
  };

  const updateQuantity = async () => {
    await axios.put(`/api/cart-items/${cartItem.productId}`, {
      quantity,
    });
    setIsEditing(false);
    await loadCart();
  };
  return (
    <div className="cart-item-details">
      <div className="product-name">{cartItem.product.name}</div>
      <div className="product-price">
        {formatCurrency(cartItem.product.priceCents)}
      </div>
      <div className="product-quantity">
        <span>
          Quantity:{" "}
          {isEditing ? (
            <input
              type="number"
              min="1"
              value={quantity}
              onChange={(e) => setQuantity(Number(e.target.value))}
              className="quantity-input"
              style={{ width: 64, display: "inline-block", marginLeft: 8 }}
            />
          ) : (
            <span className="quantity-label">{cartItem.quantity}</span>
          )}
        </span>
        {isEditing ? (
          <span
            className="update-quantity-link link-primary"
            onClick={updateQuantity}
          >
            Save
          </span>
        ) : (
          <span
            className="update-quantity-link link-primary"
            onClick={() => setIsEditing(true)}
          >
            Update
          </span>
        )}
        <span
          className="delete-quantity-link link-primary"
          onClick={deleteCartItem}
        >
          Delete
        </span>
      </div>
    </div>
  );
}

export default CartItems;
