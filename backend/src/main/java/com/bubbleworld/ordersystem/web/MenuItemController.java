package com.bubbleworld.ordersystem.web;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

import com.bubbleworld.ordersystem.domain.ItemCategory;
import com.bubbleworld.ordersystem.service.MenuItemService;
import com.bubbleworld.ordersystem.web.dto.MenuItemRequest;
import com.bubbleworld.ordersystem.web.dto.MenuItemResponse;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/items")
public class MenuItemController {

    private final MenuItemService menuItemService;

    public MenuItemController(MenuItemService menuItemService) {
        this.menuItemService = menuItemService;
    }

    /** Customer + admin: list menu items */
    @GetMapping
    public List<MenuItemResponse> list(
            @RequestParam(required = false) ItemCategory category,
            @RequestParam(required = false) String subcategory,
            @RequestParam(defaultValue = "true") boolean availableOnly
    ) {
        return menuItemService.list(category, subcategory, availableOnly);
    }

    @GetMapping("/{id}")
    public MenuItemResponse get(@PathVariable Long id) {
        return menuItemService.getById(id);
    }

    /** Admin: create menu item */
    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public MenuItemResponse create(@Valid @RequestBody MenuItemRequest request) {
        return menuItemService.create(request);
    }

    /** Admin: update menu item */
    @PutMapping("/{id}")
    public MenuItemResponse update(@PathVariable Long id, @Valid @RequestBody MenuItemRequest request) {
        return menuItemService.update(id, request);
    }

    /** Admin: delete menu item */
    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void delete(@PathVariable Long id) {
        menuItemService.delete(id);
    }
}
