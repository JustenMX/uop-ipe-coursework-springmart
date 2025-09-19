/* eslint-disable react/prop-types */
import React, { createContext, useContext, useState, useEffect } from "react";
import springmartAPI from "../api/springmartAPI";
import { useAuth } from "./AuthContext";

const ProductContext = createContext();

export const ProductProvider = ({ children }) => {
  const { token } = useAuth();
  const [productList, setProductList] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      if (!token) {
        setLoading(false);
        return;
      }

      try {
        const response = await springmartAPI.get("/product", {
          headers: { Authorization: `Bearer ${token}` },
        });

        // Ensure response is always array
        const products = response.data?.data ?? response.data ?? [];
        setProductList(products);
      } catch (error) {
        console.error("Failed to fetch products:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [token]);

  return (
    <ProductContext.Provider value={{ productList, loading }}>
      {children}
    </ProductContext.Provider>
  );
};

export const useProducts = () => useContext(ProductContext);
