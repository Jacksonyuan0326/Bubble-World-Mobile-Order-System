package com.bubbleworld.ordersystem.web.dto;

import java.math.BigDecimal;
import java.time.Instant;
import java.util.Arrays;
import java.util.List;

import com.bubbleworld.ordersystem.domain.ItemCategory;
import com.bubbleworld.ordersystem.domain.MenuItem;

public record MenuItemResponse(
        Long id,
        String nameZh,
        String nameEn,
        String descriptionZh,
        String descriptionEn,
        BigDecimal price,
        String imageUrl,
        ItemCategory category,
        String subcategory,
        List<String> ingredients,
        boolean available,
        Instant createdAt,
        Instant updatedAt
) {
    public static MenuItemResponse from(MenuItem item) {
        List<String> ingredients = item.getIngredients() == null || item.getIngredients().isBlank()
                ? List.of()
                : Arrays.stream(item.getIngredients().split(","))
                        .map(String::trim)
                        .filter(s -> !s.isEmpty())
                        .toList();

        return new MenuItemResponse(
                item.getId(),
                item.getNameZh(),
                item.getNameEn(),
                item.getDescriptionZh(),
                item.getDescriptionEn(),
                item.getPrice(),
                item.getImageUrl(),
                item.getCategory(),
                item.getSubcategory(),
                ingredients,
                item.isAvailable(),
                item.getCreatedAt(),
                item.getUpdatedAt()
        );
    }
}
