package com.ecommerce.order.dto;

import com.fasterxml.jackson.annotation.JsonProperty;
import java.util.List;

public class OrderRequest {
    @JsonProperty("userEmail")
    private String userEmail;

    @JsonProperty("items")
    private List<OrderItemRequest> items;

    public OrderRequest() {}

    public OrderRequest(String userEmail, List<OrderItemRequest> items) {
        this.userEmail = userEmail;
        this.items = items;
    }

    public String getUserEmail() { return userEmail; }
    public void setUserEmail(String userEmail) { this.userEmail = userEmail; }

    public List<OrderItemRequest> getItems() { return items; }
    public void setItems(List<OrderItemRequest> items) { this.items = items; }
}
