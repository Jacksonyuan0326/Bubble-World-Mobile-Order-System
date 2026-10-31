package com.bubbleworld.ordersystem.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.bubbleworld.ordersystem.domain.ItemCategory;
import com.bubbleworld.ordersystem.domain.MenuItem;

public interface MenuItemRepository extends JpaRepository<MenuItem, Long> {

    List<MenuItem> findByCategoryAndAvailableTrue(ItemCategory category);

    List<MenuItem> findByCategoryAndSubcategoryAndAvailableTrue(ItemCategory category, String subcategory);

    List<MenuItem> findByAvailableTrue();
}
