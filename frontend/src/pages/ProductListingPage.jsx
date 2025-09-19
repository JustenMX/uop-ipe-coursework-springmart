import React from "react";
import ProductListingContainer from "../components/ProductListingContainer";
import SpringMartNavigation from "../components/SpringMartNavigation";
import { useProducts } from "../context/ProductContext";

function ProductListingPage() {
  const { productList, loading } = useProducts();

  if (loading) return <div>Loading products...</div>;

  return (
    <div>
      <SpringMartNavigation />
      <ProductListingContainer productList={productList} />
    </div>
  );
}

export default ProductListingPage;
