package com.ridenova.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data @NoArgsConstructor @AllArgsConstructor @Builder
public class DriverDTO {
    private Long id;
    private String name;
    private String phone;
    private String email;
    private String licenseNumber;
    private String vehicleType;
    private String vehicleNumber;
    private Double rating;
    private Boolean verified;
    private Boolean available;
    private Integer totalRides;
    private Integer behaviourScore;
}
