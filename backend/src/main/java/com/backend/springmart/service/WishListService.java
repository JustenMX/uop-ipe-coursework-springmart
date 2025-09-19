package com.backend.springmart.service;

import java.util.List;

import com.backend.springmart.dto.ProductDto;
import com.backend.springmart.dto.SpringUserRegistration;
import com.backend.springmart.entity.WishList;
import com.backend.springmart.entity.WishListItem;

public interface WishListService {

    /**
     * CREATE WISHLIST UPON USER REGISTRATION
     * 
     * @param wishList
     * @return
     */
    WishList createWishList(WishList wishList, SpringUserRegistration springUserRegistration);

    /**
     * GET ALL WISHLIST
     * 
     * @return
     */
    List<WishList> getAllWishList();

    /**
     * GET WISHLIST
     * 
     * @param id
     * @return
     */
    WishList getWishList(Long id);

    /**
     * ADD WISHLIST ITEM TO WISHLIST
     * 
     * @param id
     * @param productDto
     * @return
     */
    WishListItem addWishListItemToWishList(long id, ProductDto productDto);

}
