package com.backend.springmart.dao;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.backend.springmart.entity.Product;

@Repository
public interface ProductRepository extends JpaRepository<Product, Long> {

}
