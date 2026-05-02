import axios from "axios";
import dayjs from "dayjs";
import { formatCurrency } from "../../util/money";

function DeliveryOptions({ deliveryOptions, cartItem, loadCart }) {
  return (
    <div className="delivery-options">
      <div className="delivery-options-title">Choose a delivery option:</div>
      {deliveryOptions.map((deliveryOption) => {
        let priceString = "FREE Shipping";
        if (deliveryOption.priceCents > 0) {
          priceString = `${formatCurrency(
            deliveryOption.priceCents
          )} - Shipping`;
        }
        // Update the delivery option using put method

        const updatedDeliveryOptions = async () => {
          await axios.put(`/api/cart-items/${cartItem.productId}`, {
            deliveryOptionId: deliveryOption.id,
          });
          await loadCart();
        };

        const isChecked = deliveryOption.id === cartItem.deliveryOptionId;
        return (
          <div
            key={deliveryOption.id}
            className="delivery-option"
            onClick={updatedDeliveryOptions}
          >
            <input
              type="radio"
              checked={isChecked}
              onChange={() => {}}
              className="delivery-option-input"
              name={`delivery-option-${cartItem.productId}`}
            />
            <div>
              <div className="delivery-option-date">
                {dayjs(deliveryOption.estimatedDeliveryTimeMs).format(
                  "dddd, MMMM D"
                )}
              </div>
              <div className="delivery-option-price">{priceString}</div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default DeliveryOptions;
