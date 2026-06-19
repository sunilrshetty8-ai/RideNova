package com.ridenova.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

@Data
public class RideRequest {
    @NotNull
    private Long userId;
    @NotBlank
    private String pickupLocation;
    @NotBlank
    private String dropLocation;
    @NotBlank
    private String rideType;
}
