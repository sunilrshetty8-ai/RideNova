package com.ridenova.controller;

import com.ridenova.dto.DashboardStats;
import com.ridenova.dto.DriverDTO;
import com.ridenova.dto.UserProfileDTO;
import com.ridenova.service.AdminService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/admin")
@RequiredArgsConstructor
public class AdminController {

    private final AdminService adminService;

    @GetMapping("/dashboard")
    public ResponseEntity<DashboardStats> getDashboard() {
        return ResponseEntity.ok(adminService.getDashboardStats());
    }

    @GetMapping("/users")
    public ResponseEntity<List<UserProfileDTO>> getUsers() {
        return ResponseEntity.ok(adminService.getAllUsers());
    }

    @GetMapping("/drivers")
    public ResponseEntity<List<DriverDTO>> getDrivers() {
        return ResponseEntity.ok(adminService.getAllDrivers());
    }

    @PutMapping("/drivers/{driverId}/verify")
    public ResponseEntity<Void> verifyDriver(@PathVariable Long driverId) {
        adminService.verifyDriver(driverId);
        return ResponseEntity.ok().build();
    }
}
