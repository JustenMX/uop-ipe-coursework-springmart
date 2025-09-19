package com.backend.springmart.dao;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.backend.springmart.entity.WishList;

@Repository
public interface WishListRepository extends JpaRepository<WishList, Long> {

}
