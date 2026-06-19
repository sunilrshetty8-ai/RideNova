package com.ridenova.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data @NoArgsConstructor @AllArgsConstructor @Builder
public class DashboardStats {
    private long totalUsers;
    private long totalDrivers;
    private long totalRides;
    private double totalRevenue;
    private long pendingVerifications;
    private long openComplaints;
}
