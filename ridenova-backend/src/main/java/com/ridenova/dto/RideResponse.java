package com.ridenova.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.time.LocalDateTime;

@Data @NoArgsConstructor @AllArgsConstructor @Builder
public class RideResponse {
    private Long id;
    private Long userId;
    private String userName;
    private Long driverId;
    private String driverName;
    private String pickupLocation;
    private String dropLocation;
    private String rideType;
    private Double fare;
    private Double distance;
    private String status;
    private Integer safetyScore;
    private String otp;
    private LocalDateTime createdAt;
    private LocalDateTime completedAt;
}
