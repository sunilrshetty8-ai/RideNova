package com.ridenova.dto;

import jakarta.validation.constraints.NotNull;
import lombok.Data;

@Data
public class PaymentRequest {
    @NotNull
    private Long rideId;
    @NotNull
    private Double amount;
    @NotNull
    private String method;
}
