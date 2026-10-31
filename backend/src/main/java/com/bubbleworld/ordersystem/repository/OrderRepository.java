package com.bubbleworld.ordersystem.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.bubbleworld.ordersystem.domain.CustomerOrder;
import com.bubbleworld.ordersystem.domain.OrderStatus;

public interface OrderRepository extends JpaRepository<CustomerOrder, Long> {

    List<CustomerOrder> findByStatusOrderByCreatedAtDesc(OrderStatus status);

    List<CustomerOrder> findAllByOrderByCreatedAtDesc();
}
