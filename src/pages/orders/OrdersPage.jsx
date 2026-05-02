import { useState, useEffect, Fragment } from "react";
import axios from "axios";

import Header from "../../components/Header";
import OrdersHeader from "./OrdersHeader";
import OrdersDetail from "./OrdersDetail";
import "./OrdersPage.css";
function OrdersPage({ cart, loadCart }) {
  const [orders, setOrders] = useState([]);
  useEffect(() => {
    const fetchOrdersData = async () => {
      const response = await axios.get("/api/orders?expand=products");
      setOrders(response.data);
    };
    fetchOrdersData();
  }, []);
  return (
    <>
      <Header cart={cart} />
      <title>Orders</title>

      <div className="orders-page">
        <div className="page-title">Your Orders</div>

        <div className="orders-grid">
          {orders.map((order) => {
            return (
              <div key={order.id} className="order-container">
                <OrdersHeader order={order} />
                <OrdersDetail order={order} loadCart={loadCart} />
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
}
export default OrdersPage;
