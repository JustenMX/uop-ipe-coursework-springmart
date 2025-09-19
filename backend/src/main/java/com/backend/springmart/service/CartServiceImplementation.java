package com.backend.springmart.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.backend.springmart.entity.Cart;
import com.backend.springmart.entity.SpringUser;
import com.backend.springmart.exception.CartNotFoundException;
import com.backend.springmart.dao.CartRepository;
import com.backend.springmart.dto.SpringUserRegistration;

import lombok.AllArgsConstructor;

@Service
@AllArgsConstructor
public class CartServiceImplementation implements CartService {

    private CartRepository cartRepository;

    /**
     * CREATE CART UPON USER REGISTRATION
     */
    @Override
    public Cart createCart(Cart cart, SpringUserRegistration springUserRegistration) {
        SpringUser findSpringUser = new SpringUser();
        findSpringUser.setId(springUserRegistration.getId());
        Cart newCart = new Cart();
        newCart.setSpringUser(findSpringUser);
        return cartRepository.save(newCart);
    }

    /**
     * GET ALL CART
     */
    @Override
    public List<Cart> getAllCarts() {
        List<Cart> allCarts = cartRepository.findAll();
        return allCarts;
    }

    /**
     * GET CART
     */
    @Override
    public Cart getCart(Long id) {
        Cart foundCart = cartRepository.findById(id).orElseThrow(() -> new CartNotFoundException(id));
        return foundCart;
    }

}
