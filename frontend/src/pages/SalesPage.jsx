import React from "react";
import SalesPageContainer from "../components/SalesPageContainer";
import SpringMartNavigation from "../components/SpringMartNavigation";
import { useProducts } from "../context/ProductContext";

function SalesPage() {
  const { productList, loading } = useProducts();

  if (loading) return <div>Loading products...</div>;
  return (
    <div>
      <SpringMartNavigation />
      <SalesPageContainer productList={productList} />
    </div>
  );
}

export default SalesPage;
