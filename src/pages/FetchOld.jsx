import React, { useEffect, useState } from "react";
import { getProductsOld } from "../API/api";

const FetchOld = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const getProductsData = async () => {
    try {
      const response = await getProductsOld();
      console.log("response", response.data.products);
      setProducts(response.data.products);
      setLoading(false);
    } catch (error) {
      console.log("error", error);
      setLoading(false);
      setError(error);
    }
  };

  useEffect(() => {
    getProductsData();
  }, []);

  if (loading)
    return (
      <h1 style={{ textAlign: "center", color: "black", fontSize: "2rem" }}>
        Loading...
      </h1>
    );
  if (error) return <h1> Error: {error.message || "Something went wrong"}</h1>;

  return (
    <>
      <div className="container">
        <div className="page-header">
          <h1>Fetch API Old way - using Axios</h1>
        </div>
        <div className="page-content">
          <ul>
            {products.map((product) => (
              <li key={product.id}>
                <div className="product-image">
                  <img src={product.images[0]} alt={product.title} />
                </div>
                <h2 className="product-title">{product.title}</h2>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </>
  );
};

export default FetchOld;
