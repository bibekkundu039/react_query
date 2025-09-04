import axios from "axios";

export const api = axios.create({
  baseURL: "https://dummyjson.com",
});

//get all products for normal axios call (old way)
export const getProductsOld = () => {
  return api.get("/products");
};

//get all products for react query (new way)
export const getProducts = async (pageNumber) => {
  const res = await api.get(`/products?limit=6&skip=${pageNumber}`);
  return res.status === 200 ? res.data.products : [];
};

//get single product
export const getSingleProduct = async (id) => {
  const res = await api.get(`/products/${id}`);
  return res.status === 200 ? res.data : [];
};

export const deleteProduct = async (id) => {
  return api.delete(`/products/${id}`);
};

export const updateProduct = async (id) => {
  return api.put(`/products/${id}`, { title: "updated title" });
};
