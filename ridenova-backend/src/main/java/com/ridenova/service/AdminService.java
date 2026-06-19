package com.ridenova.service;

import com.ridenova.dto.DashboardStats;
import com.ridenova.dto.DriverDTO;
import com.ridenova.dto.UserProfileDTO;
import java.util.List;

public interface AdminService {
    DashboardStats getDashboardStats();
    List<UserProfileDTO> getAllUsers();
    List<DriverDTO> getAllDrivers();
    void verifyDriver(Long driverId);
}
