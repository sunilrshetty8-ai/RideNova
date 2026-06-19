package com.ridenova.controller;

import com.ridenova.dto.RideRequest;
import com.ridenova.dto.RideResponse;
import com.ridenova.service.RideService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/rides")
@RequiredArgsConstructor
public class RideController {

    private final RideService rideService;

    @PostMapping("/book")
    public ResponseEntity<RideResponse> bookRide(@Valid @RequestBody RideRequest request) {
        return ResponseEntity.ok(rideService.bookRide(request));
    }

    @GetMapping("/user/{userId}")
    public ResponseEntity<List<RideResponse>> getUserRides(@PathVariable Long userId) {
        return ResponseEntity.ok(rideService.getRidesByUser(userId));
    }

    @GetMapping("/{rideId}")
    public ResponseEntity<RideResponse> getRide(@PathVariable Long rideId) {
        return ResponseEntity.ok(rideService.getRideById(rideId));
    }

    @PutMapping("/{rideId}/cancel")
    public ResponseEntity<Void> cancelRide(@PathVariable Long rideId) {
        rideService.cancelRide(rideId);
        return ResponseEntity.ok().build();
    }
}
