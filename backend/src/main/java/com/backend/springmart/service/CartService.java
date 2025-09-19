package com.backend.springmart.service;

import java.util.List;

import com.backend.springmart.dto.SpringUserRegistration;
import com.backend.springmart.entity.Cart;

public interface CartService {

    /**
     * CREATE CART UPON USER REGISTRATION
     * 
     * @param cartDto
     * @return
     */
    Cart createCart(Cart cart, SpringUserRegistration springUserRegistration);

    /**
     * GET ALL CART
     * 
     * @return
     */
    List<Cart> getAllCarts();

    /**
     * GET CART
     * 
     * @param id
     * @return
     */
    Cart getCart(Long id);

}
