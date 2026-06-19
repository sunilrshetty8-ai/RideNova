package com.ridenova.entity;

import jakarta.persistence.*;
import lombok.*;
import org.hibernate.annotations.CreationTimestamp;
import java.time.LocalDate;
import java.time.LocalDateTime;

@Entity
@Table(name = "drivers")
@Getter @Setter
@NoArgsConstructor @AllArgsConstructor @Builder
public class Driver {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @Column(nullable = false)
    private String name;
    
    @Column(nullable = false)
    private String phone;
    
    @Column(unique = true, nullable = false)
    private String email;
    
    @Column(nullable = false)
    private String licenseNumber;
    
    @Column(nullable = false)
    private String vehicleType;
    
    @Column(nullable = false)
    private String vehicleNumber;
    
    private Double rating;
    private Boolean verified;
    private Boolean available;
    private Integer totalRides;
    private Double totalEarnings;
    private Integer behaviourScore;
    private LocalDate lastSafetyCheck;
    
    @CreationTimestamp
    private LocalDateTime createdAt;
}
