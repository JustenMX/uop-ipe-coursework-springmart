import React from "react";
import { useProducts } from "../context/ProductContext";
import SpringMartContainer from "../components/SpringMartContainer";

function SpringMartPage() {
  const { productList, loading } = useProducts();

  if (loading) return <div>Loading products...</div>;

  return (
    <>
      <SpringMartContainer productList={productList} />
    </>
  );
}

export default SpringMartPage;
