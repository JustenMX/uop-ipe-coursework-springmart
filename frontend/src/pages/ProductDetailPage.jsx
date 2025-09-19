import React from "react";
import SpringMartFooter from "../components/SpringMartFooter";
import ProductDetailContainer from "../components/ProductDetailContainer";
import SpringMartNavigation from "../components/SpringMartNavigation";
import { useProducts } from "../context/ProductContext";

function ProductDetailPage() {
  const { productList, loading } = useProducts();
  if (loading) return <div>Loading product details...</div>;

  return (
    <div>
      <SpringMartNavigation />
      <ProductDetailContainer productList={productList} />
      <SpringMartFooter />
    </div>
  );
}

export default ProductDetailPage;
