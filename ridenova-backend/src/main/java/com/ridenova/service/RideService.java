package com.ridenova.service;

import com.ridenova.dto.RideRequest;
import com.ridenova.dto.RideResponse;
import java.util.List;

public interface RideService {
    RideResponse bookRide(RideRequest request);
    List<RideResponse> getRidesByUser(Long userId);
    RideResponse getRideById(Long rideId);
    void cancelRide(Long rideId);
}
