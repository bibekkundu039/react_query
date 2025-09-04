import { useQuery } from "@tanstack/react-query";
import React from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getSingleProduct } from "../API/api";

const FetchIndividual = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  //   console.log(id);

  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["product", id],
    queryFn: () => getSingleProduct(id),
  });

  if (isLoading)
    return (
      <div className="loading-container">
        <h1 style={{ textAlign: "center", color: "black", fontSize: "2rem" }}>
          Loading...
        </h1>
      </div>
    );
  if (isError) return <h1>{error.message}</h1>;

  return (
    <>
      <div className="container">
        <div className="product-card">
          <div className="card-product-image">
            <img src={data.images[0]} alt={data.title} />
          </div>
          <div className="product-details">
            <h2>{data.title}</h2>
            <h3>${data.price}</h3>
            <p>{data.description}</p>
            <button onClick={() => navigate(-1)}>Go Back</button>
          </div>
        </div>
      </div>
    </>
  );
};

export default FetchIndividual;
