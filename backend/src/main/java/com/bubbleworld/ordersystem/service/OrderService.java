package com.bubbleworld.ordersystem.service;

import java.util.List;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.bubbleworld.ordersystem.domain.CustomerOrder;
import com.bubbleworld.ordersystem.domain.MenuItem;
import com.bubbleworld.ordersystem.domain.OrderLine;
import com.bubbleworld.ordersystem.domain.OrderStatus;
import com.bubbleworld.ordersystem.repository.OrderRepository;
import com.bubbleworld.ordersystem.web.BadRequestException;
import com.bubbleworld.ordersystem.web.NotFoundException;
import com.bubbleworld.ordersystem.web.dto.CreateOrderRequest;
import com.bubbleworld.ordersystem.web.dto.OrderResponse;

@Service
public class OrderService {

    private final OrderRepository orderRepository;
    private final MenuItemService menuItemService;

    public OrderService(OrderRepository orderRepository, MenuItemService menuItemService) {
        this.orderRepository = orderRepository;
        this.menuItemService = menuItemService;
    }

    @Transactional(readOnly = true)
    public List<OrderResponse> list(OrderStatus status) {
        List<CustomerOrder> orders = status == null
                ? orderRepository.findAllByOrderByCreatedAtDesc()
                : orderRepository.findByStatusOrderByCreatedAtDesc(status);
        return orders.stream().map(OrderResponse::from).toList();
    }

    @Transactional(readOnly = true)
    public OrderResponse getById(Long id) {
        return OrderResponse.from(findEntity(id));
    }

    @Transactional
    public OrderResponse create(CreateOrderRequest request) {
        CustomerOrder order = new CustomerOrder();
        order.setNote(request.note());
        order.setLanguage(request.language() == null ? "zh" : request.language());
        order.setStatus(OrderStatus.PENDING);

        for (CreateOrderRequest.CreateOrderLineRequest lineReq : request.lines()) {
            MenuItem menuItem = menuItemService.findEntity(lineReq.menuItemId());
            if (!menuItem.isAvailable()) {
                throw new BadRequestException("Menu item is not available: " + menuItem.getId());
            }

            OrderLine line = new OrderLine();
            line.setMenuItemId(menuItem.getId());
            line.setItemName(menuItem.getNameZh() + " / " + menuItem.getNameEn());
            line.setUnitPrice(menuItem.getPrice());
            line.setQuantity(lineReq.quantity());
            line.setOptions(lineReq.options());
            order.addLine(line);
        }

        order.recalculateTotal();
        return OrderResponse.from(orderRepository.save(order));
    }

    @Transactional
    public OrderResponse updateStatus(Long id, OrderStatus status) {
        CustomerOrder order = findEntity(id);
        order.setStatus(status);
        return OrderResponse.from(orderRepository.save(order));
    }

    private CustomerOrder findEntity(Long id) {
        return orderRepository.findById(id)
                .orElseThrow(() -> new NotFoundException("Order not found: " + id));
    }
}
