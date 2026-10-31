package com.bubbleworld.ordersystem.web.dto;

import java.math.BigDecimal;
import java.time.Instant;
import java.util.List;

import com.bubbleworld.ordersystem.domain.CustomerOrder;
import com.bubbleworld.ordersystem.domain.OrderStatus;

public record OrderResponse(
        Long id,
        OrderStatus status,
        String note,
        String language,
        BigDecimal totalAmount,
        List<OrderLineResponse> lines,
        Instant createdAt,
        Instant updatedAt
) {
    public static OrderResponse from(CustomerOrder order) {
        List<OrderLineResponse> lines = order.getLines().stream()
                .map(OrderLineResponse::from)
                .toList();

        return new OrderResponse(
                order.getId(),
                order.getStatus(),
                order.getNote(),
                order.getLanguage(),
                order.getTotalAmount(),
                lines,
                order.getCreatedAt(),
                order.getUpdatedAt()
        );
    }
}
