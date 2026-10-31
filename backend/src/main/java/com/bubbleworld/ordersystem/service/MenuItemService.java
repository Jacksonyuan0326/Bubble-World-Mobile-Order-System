package com.bubbleworld.ordersystem.service;

import java.util.List;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.bubbleworld.ordersystem.domain.ItemCategory;
import com.bubbleworld.ordersystem.domain.MenuItem;
import com.bubbleworld.ordersystem.repository.MenuItemRepository;
import com.bubbleworld.ordersystem.web.NotFoundException;
import com.bubbleworld.ordersystem.web.dto.MenuItemRequest;
import com.bubbleworld.ordersystem.web.dto.MenuItemResponse;

@Service
public class MenuItemService {

    private final MenuItemRepository menuItemRepository;

    public MenuItemService(MenuItemRepository menuItemRepository) {
        this.menuItemRepository = menuItemRepository;
    }

    @Transactional(readOnly = true)
    public List<MenuItemResponse> list(ItemCategory category, String subcategory, boolean availableOnly) {
        List<MenuItem> items;

        if (category != null && subcategory != null && !subcategory.isBlank()) {
            items = availableOnly
                    ? menuItemRepository.findByCategoryAndSubcategoryAndAvailableTrue(category, subcategory)
                    : menuItemRepository.findAll().stream()
                            .filter(i -> i.getCategory() == category
                                    && subcategory.equals(i.getSubcategory()))
                            .toList();
        } else if (category != null) {
            items = availableOnly
                    ? menuItemRepository.findByCategoryAndAvailableTrue(category)
                    : menuItemRepository.findAll().stream()
                            .filter(i -> i.getCategory() == category)
                            .toList();
        } else if (availableOnly) {
            items = menuItemRepository.findByAvailableTrue();
        } else {
            items = menuItemRepository.findAll();
        }

        return items.stream().map(MenuItemResponse::from).toList();
    }

    @Transactional(readOnly = true)
    public MenuItemResponse getById(Long id) {
        return MenuItemResponse.from(findEntity(id));
    }

    @Transactional
    public MenuItemResponse create(MenuItemRequest request) {
        MenuItem item = new MenuItem();
        apply(item, request);
        return MenuItemResponse.from(menuItemRepository.save(item));
    }

    @Transactional
    public MenuItemResponse update(Long id, MenuItemRequest request) {
        MenuItem item = findEntity(id);
        apply(item, request);
        return MenuItemResponse.from(menuItemRepository.save(item));
    }

    @Transactional
    public void delete(Long id) {
        if (!menuItemRepository.existsById(id)) {
            throw new NotFoundException("Menu item not found: " + id);
        }
        menuItemRepository.deleteById(id);
    }

    public MenuItem findEntity(Long id) {
        return menuItemRepository.findById(id)
                .orElseThrow(() -> new NotFoundException("Menu item not found: " + id));
    }

    private void apply(MenuItem item, MenuItemRequest request) {
        item.setNameZh(request.nameZh());
        item.setNameEn(request.nameEn());
        item.setDescriptionZh(request.descriptionZh());
        item.setDescriptionEn(request.descriptionEn());
        item.setPrice(request.price());
        item.setImageUrl(request.imageUrl());
        item.setCategory(request.category());
        item.setSubcategory(request.subcategory());
        item.setIngredients(joinIngredients(request.ingredients()));
        item.setAvailable(request.available() == null || request.available());
    }

    private String joinIngredients(List<String> ingredients) {
        if (ingredients == null || ingredients.isEmpty()) {
            return null;
        }
        return String.join(",", ingredients);
    }
}
