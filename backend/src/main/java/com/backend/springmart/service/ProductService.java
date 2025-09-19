package com.backend.springmart.service;

import java.io.InputStreamReader;
import java.util.List;

import com.backend.springmart.dto.ProductDto;
import com.backend.springmart.entity.Product;

public interface ProductService {

    /**
     * CREATE PRODUCT
     * 
     * @param productDto
     * @return
     */
    Product addProduct(ProductDto productDto);

    /**
     * GET ALL PRODUCTS
     * 
     * @return
     */
    List<Product> getAllProducts();

    /**
     * GET ONE PRODUCT
     * 
     * @param id
     * @return
     */
    Product getProduct(Long id);

    /**
     * UPDATE PRODUCT
     * 
     * @param id
     * @param productDto
     * @return
     */
    Product updateProduct(Long id, ProductDto productDto);

    /**
     * DELETE PRODUCT
     * 
     * @param id
     */
    void deleteProduct(Long id);

    /**
     * IMPORT PRODUCTS FROM CSV
     * 
     * @param filePath
     */

    void importProductsFromCSV(InputStreamReader reader);
}
