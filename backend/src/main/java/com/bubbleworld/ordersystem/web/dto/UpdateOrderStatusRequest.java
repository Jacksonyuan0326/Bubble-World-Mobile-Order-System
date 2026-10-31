package com.bubbleworld.ordersystem.web.dto;

import com.bubbleworld.ordersystem.domain.OrderStatus;

import jakarta.validation.constraints.NotNull;

public record UpdateOrderStatusRequest(
        @NotNull OrderStatus status
) {
}
