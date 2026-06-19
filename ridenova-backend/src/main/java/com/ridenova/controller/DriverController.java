package com.ridenova.controller;

import com.ridenova.dto.DriverDTO;
import com.ridenova.dto.RideResponse;
import com.ridenova.service.DriverService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/drivers")
@RequiredArgsConstructor
public class DriverController {

    private final DriverService driverService;

    @GetMapping("/available")
    public ResponseEntity<List<DriverDTO>> getAvailableDrivers() {
        return ResponseEntity.ok(driverService.getAvailableDrivers());
    }

    @PutMapping("/{driverId}/accept/{rideId}")
    public ResponseEntity<Void> acceptRide(@PathVariable Long driverId, @PathVariable Long rideId) {
        driverService.acceptRide(driverId, rideId);
        return ResponseEntity.ok().build();
    }

    @PutMapping("/{driverId}/complete/{rideId}")
    public ResponseEntity<Void> completeRide(@PathVariable Long driverId, @PathVariable Long rideId) {
        driverService.completeRide(driverId, rideId);
        return ResponseEntity.ok().build();
    }

    @GetMapping("/{driverId}/rides")
    public ResponseEntity<List<RideResponse>> getDriverRides(@PathVariable Long driverId) {
        return ResponseEntity.ok(driverService.getDriverRides(driverId));
    }
}
