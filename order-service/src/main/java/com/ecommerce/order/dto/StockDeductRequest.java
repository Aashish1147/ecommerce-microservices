package com.ecommerce.order.dto;

import com.fasterxml.jackson.annotation.JsonProperty;

public class StockDeductRequest {
    @JsonProperty("quantity")
    private Integer quantity;

    public StockDeductRequest() {}

    public StockDeductRequest(Integer quantity) {
        this.quantity = quantity;
    }

    public Integer getQuantity() { return quantity; }
    public void setQuantity(Integer quantity) { this.quantity = quantity; }
}
