package com.backend.springmart.dao;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.backend.springmart.entity.Cart;

@Repository
public interface CartRepository extends JpaRepository<Cart, Long> {

}
