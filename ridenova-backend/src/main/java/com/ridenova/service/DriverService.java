package com.ridenova.service;

import com.ridenova.dto.DriverDTO;
import com.ridenova.dto.RideResponse;
import java.util.List;

public interface DriverService {
    List<DriverDTO> getAvailableDrivers();
    void acceptRide(Long driverId, Long rideId);
    void completeRide(Long driverId, Long rideId);
    List<RideResponse> getDriverRides(Long driverId);
}
