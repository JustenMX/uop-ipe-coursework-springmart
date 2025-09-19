package com.backend.springmart.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.backend.springmart.dao.WishListItemRepository;
import com.backend.springmart.dto.ProductDto;
import com.backend.springmart.entity.WishListItem;
import com.backend.springmart.exception.WishListItemNotFoundException;

import lombok.AllArgsConstructor;

@Service
@AllArgsConstructor
public class WishListItemServiceImplementation implements WishListItemService {

    private WishListItemRepository wishListItemRepository;

    /**
     * CREATE WISHLIST ITEM UPON ADD TO WISHLIST
     */

    @Override
    public WishListItem createWishListItem(WishListItem wishListItem, ProductDto productDto) {

        return wishListItemRepository.save(wishListItem);

    }

    /**
     * GET ALL WISHLIST ITEMS
     */

    @Override
    public List<WishListItem> getAllWishListItems() {
        List<WishListItem> allWishListItems = wishListItemRepository.findAll();
        return allWishListItems;
    }

    /**
     * GET WISHLIST ITEM BASE ON THE ID
     * 
     * @return
     */
    @Override
    public WishListItem getWishListItem(Long id) {
        WishListItem foundWishListItem = wishListItemRepository.findById(id)
                .orElseThrow(() -> new WishListItemNotFoundException(id));

        return foundWishListItem;

    }

    /**
     * DELETE WISHLIST ITEM
     */
    @Override
    public void deleteWishListItem(Long id) {
        wishListItemRepository.deleteById(id);
    }

    /**
     * SEARCH WISHLIST ITEMS BY ID
     */
    @Override
    public List<WishListItem> searchWishListItemsById(Long id) {
        List<WishListItem> foundWishListItemsById = wishListItemRepository.findByWishListId(id);
        return (List<WishListItem>) foundWishListItemsById;
    }

}
