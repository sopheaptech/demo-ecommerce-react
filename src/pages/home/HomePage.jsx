import { useEffect, useState } from "react";
// import { products } from "../../starting-code/data/products"; // local product
import Header from "../../components/Header";
import axios from "axios";
import "./HomePage.css";
import ProductsGrid from "./ProductsGrid";

function HomePage({ cart, loadCart }) {
  const [products, setProducts] = useState([]);
  // IN React when we use Asyncronuse code, we usally use async/await instead of Promise
  // To use async/await inside useEffect, we need to create an async new function

  useEffect(() => {
    const getHomeData = async () => {
      const response = await axios.get("/api/products");
      setProducts(response.data);
    };
    getHomeData();
  }, []);

  return (
    <>
      <title>Ecomerce Project</title>
      <Header cart={cart} />
      <div className="home-page">
        <ProductsGrid products={products} loadCart={loadCart} />
      </div>
    </>
  );
}
export default HomePage;
