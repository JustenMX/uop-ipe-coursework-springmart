/* eslint-disable react/prop-types */
import React from "react";
import { useParams } from "react-router";
import ProductDetailCard from "./ProductDetailCard";
import springmartAPI from "../api/springmartAPI";
import { toast, ToastContainer } from "react-toastify";
import { useAuth } from "../context/AuthContext";
import "react-toastify/dist/ReactToastify.css";

function ProductDetailContainer(props) {
  const { token, userId } = useAuth();
  const { productList } = props;
  const { productId } = useParams();

  // Find product by ID
  const queryProduct = productList.filter((product) => product.id == productId);
  console.log("queryProduct:", queryProduct);

  if (queryProduct.length === 0) {
    return (
      <div className="text-center text-red-500 font-bold text-lg">
        Product not found.
      </div>
    );
  }

  const product = queryProduct[0];
  console.log("Request Body:", product);

  /**
   * Add to Wishlist Function
   */
  const addItemToWishList = async () => {
    try {
      const headers = { Authorization: `Bearer ${token}` };
      const response = await springmartAPI.post(
        `wishlist/${userId}/wishlistitem`,
        product,
        { headers }
      );

      console.log("API Response:", response.data);
      if (response.status === 200) {
        toast.success("Added to Wishlist successfully");
      } else {
        throw new Error("Failed to add item.");
      }
    } catch (error) {
      console.error("Error adding to wishlist:", error);
      toast.error("Failed to add to Wishlist");
    }
  };

  return (
    <div className="bg-white py-6 sm:py-8 lg:py-12">
      <ToastContainer
        position="top-right"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="dark"
      />
      <div className="mx-auto max-w-screen-lg px-4 md:px-8">
        <div className="grid gap-8 md:grid-cols-2">
          <ProductDetailCard
            productImgSrcOne={product.imgUrl}
            productImgAltOne={product.imgAlt}
            productPromotionLabel={product.saleItem}
            productDetailBrand={product.brand}
            productDetailName={product.label}
            productDetailCurrentPrice={product.currentPrice}
            productDetailOriginalPrice={product.originalPrice}
            productDetailDescription={product.description}
            addToWishList={addItemToWishList}
          />
        </div>
      </div>
    </div>
  );
}

export default ProductDetailContainer;
