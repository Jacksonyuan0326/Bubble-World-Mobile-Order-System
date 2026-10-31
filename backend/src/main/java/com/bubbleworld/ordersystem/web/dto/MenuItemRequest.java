package com.bubbleworld.ordersystem.web.dto;

import java.math.BigDecimal;
import java.util.List;

import com.bubbleworld.ordersystem.domain.ItemCategory;

import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

public record MenuItemRequest(
        @NotBlank String nameZh,
        @NotBlank String nameEn,
        String descriptionZh,
        String descriptionEn,
        @NotNull @DecimalMin("0.0") BigDecimal price,
        String imageUrl,
        @NotNull ItemCategory category,
        String subcategory,
        List<String> ingredients,
        Boolean available
) {
}
