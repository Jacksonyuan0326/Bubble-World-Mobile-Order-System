package com.bubbleworld.ordersystem.web.dto;

import java.math.BigDecimal;

import com.bubbleworld.ordersystem.domain.OrderLine;

public record OrderLineResponse(
        Long id,
        Long menuItemId,
        String itemName,
        BigDecimal unitPrice,
        int quantity,
        String options,
        BigDecimal lineTotal
) {
    public static OrderLineResponse from(OrderLine line) {
        return new OrderLineResponse(
                line.getId(),
                line.getMenuItemId(),
                line.getItemName(),
                line.getUnitPrice(),
                line.getQuantity(),
                line.getOptions(),
                line.lineTotal()
        );
    }
}
