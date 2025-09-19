package com.backend.springmart.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.backend.springmart.dao.WishListItemRepository;
import com.backend.springmart.dao.WishListRepository;
import com.backend.springmart.dto.ProductDto;
import com.backend.springmart.dto.SpringUserRegistration;
import com.backend.springmart.entity.Product;
import com.backend.springmart.entity.SpringUser;
import com.backend.springmart.entity.WishList;
import com.backend.springmart.entity.WishListItem;
import com.backend.springmart.exception.WishListNotFoundException;

import lombok.AllArgsConstructor;

@Service
@AllArgsConstructor
public class WishListServiceImplementation implements WishListService {

    private WishListRepository wishListRepository;
    private WishListItemRepository wishListItemRepository;
    private ProductServiceImplementation productService;

    /**
     * CREATE WISHLIST UPON USER REGISTRATION
     */

    @Override
    public WishList createWishList(WishList wishList, SpringUserRegistration springUserRegistration) {

        SpringUser springUser = new SpringUser();
        springUser.setId(springUserRegistration.getId());

        WishList newWishList = new WishList();
        newWishList.setSpringUser(springUser);
        return wishListRepository.save(newWishList);
    }

    /**
     * GET ALL WISHLIST
     */
    @Override
    public List<WishList> getAllWishList() {
        List<WishList> allWishLists = wishListRepository.findAll();
        return allWishLists;
    }

    /**
     * GET WISHLIST
     */
    @Override
    public WishList getWishList(Long id) {
        WishList foundWishList = wishListRepository.findById(id).orElseThrow(() -> new WishListNotFoundException(id));
        return foundWishList;
    }

    @Override
    public WishListItem addWishListItemToWishList(long id, ProductDto productDto) {
        WishList selectedWishList = wishListRepository.findById(id)
                .orElseThrow(() -> new WishListNotFoundException(id));
        WishListItem newWishListItem = new WishListItem();
        Long productId = productDto.getId();
        Product product = productService.getProduct(productId);
        newWishListItem.setProductId(product.getId());
        newWishListItem.setBrand(product.getBrand());
        newWishListItem.setLabel(product.getLabel());
        newWishListItem.setDescription(product.getDescription());
        newWishListItem.setCurrentPrice(product.getCurrentPrice());
        newWishListItem.setOriginalPrice(product.getOriginalPrice());
        newWishListItem.setSaleItem(product.isSaleItem());
        newWishListItem.setProductCategory(product.getProductCategory());
        newWishListItem.setImgUrl(product.getImgUrl());
        newWishListItem.setWishList(selectedWishList);
        return wishListItemRepository.save(newWishListItem);
    }

}
