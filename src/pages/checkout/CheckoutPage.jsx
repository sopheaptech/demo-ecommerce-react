import { useState, useEffect } from "react";
import axios from "axios";
import CheckoutHeader from "./CheckoutHeader";
import OrdersSummary from "./OrdersSummary";
import PaymentSummary from "./PaymentSummary";
import "./checkout-header.css";
import "./CheckoutPage.css";

function CheckoutPage({ cart, loadCart }) {
  const [deliveryOptions, setDeliveryOption] = useState([]);
  const [paymentSummary, setPaymentSummary] = useState(null);

  useEffect(() => {
    const fetchDeliveryOption = async () => {
      const response = await axios.get(
        "/api/delivery-options?expand=estimatedDeliveryTime"
      );
      setDeliveryOption(response.data);
    };
    fetchDeliveryOption();
  }, []);

  useEffect(() => {
    const fetchPaymentSummary = async () => {
      const response = await axios.get("/api/payment-summary");
      setPaymentSummary(response.data);
    };
    fetchPaymentSummary();
  }, [cart]);

  return (
    <div>
      <title>Checkout</title>
      <CheckoutHeader paymentSummary={paymentSummary} />
      <div className="checkout-page">
        <div className="page-title">Review your order</div>
        <div className="checkout-grid">
          <OrdersSummary
            cart={cart}
            deliveryOptions={deliveryOptions}
            loadCart={loadCart}
          />
          <PaymentSummary paymentSummary={paymentSummary} loadCart={loadCart} />
        </div>
      </div>
    </div>
  );
}
export default CheckoutPage;
