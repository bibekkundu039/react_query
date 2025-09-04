import {
  keepPreviousData,
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
import React, { useState } from "react";
import { getProducts, deleteProduct, updateProduct } from "../API/api";
import { NavLink } from "react-router-dom";

const FetchRQ = () => {
  const [pageNumber, setPageNumber] = useState(0);

  const queryClient = useQueryClient();

  // useQuery hook to fetch data using React Query
  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["products", pageNumber], // useState
    queryFn: () => getProducts(pageNumber), // useEffect
    // staleTime: 10000,
    // refetchInterval: 1000,
    // refetchIntervalInBackground: true,
    placeholderData: keepPreviousData,
  });

  // useMutation hook to delete a product
  const { mutate: deleteProductData } = useMutation({
    mutationFn: (id) => deleteProduct(id),
    onSuccess: (data, id) => {
      queryClient.setQueryData(["products", pageNumber], (oldData) => {
        return oldData?.filter((product) => product.id !== id);
      });
    },
  });

  // useMutation hook to update a product
  const { mutate: updateProductData } = useMutation({
    mutationFn: (id) => updateProduct(id),
    onSuccess: (ApiData, ApiId) => {
      // console.log(data, id);
      queryClient.setQueryData(["products", pageNumber], (oldData) => {
        return oldData?.map((product) => {
          if (product.id === ApiId) {
            return { ...product, title: ApiData.data.title };
          }
          return product;
        });
      });
    },
  });

  if (isLoading)
    return (
      <div className="loading-container">
        <h1 style={{ textAlign: "center", color: "black", fontSize: "2rem" }}>
          Loading...
        </h1>
      </div>
    );
  if (isError)
    return (
      <h1 style={{ textAlign: "center", color: "black", fontSize: "2rem" }}>
        {error.message || "Something went wrong"}
      </h1>
    );

  return (
    <>
      <div className="container">
        <div className="page-header">
          <h1>Fetch API New way - using React Query</h1>
        </div>
        <div className="page-content">
          <ul>
            {data?.map((product) => (
              <li key={product.id}>
                <NavLink to={`/rq/${product.id}`}>
                  <div className="product-image">
                    <img src={product.images[0]} alt={product.title} />
                  </div>
                  <h2 className="product-title">{product.title}</h2>
                </NavLink>

                <div className="btn-group">
                  <button
                    className="delete-btn"
                    onClick={() => deleteProductData(product.id)}>
                    Delete
                  </button>
                  <button
                    className="delete-btn"
                    onClick={() => updateProductData(product.id)}>
                    Update
                  </button>
                </div>
              </li>
            ))}
          </ul>
          <div className="pagination">
            <button
              disabled={pageNumber === 0 ? true : false}
              onClick={() => setPageNumber((prev) => prev - 6)}>
              Prev
            </button>
            <h1>Page {pageNumber / 6 + 1}</h1>
            <button onClick={() => setPageNumber((prev) => prev + 6)}>
              Next
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default FetchRQ;
