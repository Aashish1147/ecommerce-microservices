package com.ecommerce.order.service;

import com.ecommerce.order.client.ProductClient;
import com.ecommerce.order.dto.*;
import com.ecommerce.order.model.Order;
import com.ecommerce.order.model.OrderItem;
import com.ecommerce.order.repository.OrderRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

@Service
public class OrderService {

    private final OrderRepository orderRepository;
    private final ProductClient productClient;

    public OrderService(OrderRepository orderRepository, ProductClient productClient) {
        this.orderRepository = orderRepository;
        this.productClient = productClient;
    }

    @Transactional
    public Order placeOrder(OrderRequest orderRequest) {
        if (orderRequest.getItems() == null || orderRequest.getItems().isEmpty()) {
            throw new IllegalArgumentException("Cannot place an empty order.");
        }

        BigDecimal totalAmount = BigDecimal.ZERO;
        List<OrderItem> orderItems = new ArrayList<>();

        // Step 1: Validate stock & fetch prices via Feign Client
        for (OrderItemRequest itemReq : orderRequest.getItems()) {
            ProductDTO product = productClient.getProductById(itemReq.getProductId());
            if (product == null) {
                throw new IllegalArgumentException("Product not found with ID: " + itemReq.getProductId());
            }

            if (product.getStockQuantity() < itemReq.getQuantity()) {
                throw new IllegalArgumentException("Insufficient stock for product '" + product.getName() + 
                        "'. Requested: " + itemReq.getQuantity() + ", Available: " + product.getStockQuantity());
            }

            BigDecimal lineTotal = product.getPrice().multiply(BigDecimal.valueOf(itemReq.getQuantity()));
            totalAmount = totalAmount.add(lineTotal);

            orderItems.add(OrderItem.builder()
                    .productId(product.getId())
                    .productName(product.getName())
                    .quantity(itemReq.getQuantity())
                    .price(product.getPrice())
                    .build());
        }

        // Step 2: Save Order
        Order order = Order.builder()
                .userEmail(orderRequest.getUserEmail())
                .totalAmount(totalAmount)
                .status("COMPLETED")
                .createdAt(LocalDateTime.now())
                .items(orderItems)
                .build();

        Order savedOrder = orderRepository.save(order);

        // Step 3: Deduct stock from Product Service
        for (OrderItemRequest itemReq : orderRequest.getItems()) {
            productClient.reduceStock(itemReq.getProductId(), new StockDeductRequest(itemReq.getQuantity()));
        }

        return savedOrder;
    }

    public List<Order> getOrdersByUser(String userEmail) {
        if (userEmail != null && !userEmail.trim().isEmpty()) {
            return orderRepository.findByUserEmailOrderByCreatedAtDesc(userEmail);
        }
        return orderRepository.findAllByOrderByCreatedAtDesc();
    }

    public Optional<Order> getOrderById(Long id) {
        return orderRepository.findById(id);
    }
}
