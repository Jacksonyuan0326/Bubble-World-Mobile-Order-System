package com.bubbleworld.ordersystem.web.dto;

import java.util.List;

import jakarta.validation.Valid;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.NotNull;

public record CreateOrderRequest(
        String note,
        String language,
        @NotEmpty @Valid List<CreateOrderLineRequest> lines
) {
    public record CreateOrderLineRequest(
            @NotNull Long menuItemId,
            @Min(1) int quantity,
            String options
    ) {
    }
}
