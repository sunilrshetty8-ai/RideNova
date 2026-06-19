package com.ridenova.service.impl;

import com.ridenova.dto.DriverDTO;
import com.ridenova.dto.RideResponse;
import com.ridenova.entity.Driver;
import com.ridenova.entity.Ride;
import com.ridenova.entity.Ride.RideStatus;
import com.ridenova.exception.ResourceNotFoundException;
import com.ridenova.repository.DriverRepository;
import com.ridenova.repository.RideRepository;
import com.ridenova.service.DriverService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class DriverServiceImpl implements DriverService {

    private final DriverRepository driverRepository;
    private final RideRepository rideRepository;

    @Override
    public List<DriverDTO> getAvailableDrivers() {
        return driverRepository.findByAvailableTrue()
            .stream().map(this::toDTO).collect(Collectors.toList());
    }

    @Override
    @Transactional
    public void acceptRide(Long driverId, Long rideId) {
        Driver driver = driverRepository.findById(driverId)
            .orElseThrow(() -> new ResourceNotFoundException("Driver not found"));
        Ride ride = rideRepository.findById(rideId)
            .orElseThrow(() -> new ResourceNotFoundException("Ride not found"));
        ride.setDriver(driver);
        ride.setStatus(RideStatus.ACCEPTED);
        driver.setAvailable(false);
        driverRepository.save(driver);
        rideRepository.save(ride);
    }

    @Override
    @Transactional
    public void completeRide(Long driverId, Long rideId) {
        Ride ride = rideRepository.findById(rideId)
            .orElseThrow(() -> new ResourceNotFoundException("Ride not found"));
        Driver driver = driverRepository.findById(driverId)
            .orElseThrow(() -> new ResourceNotFoundException("Driver not found"));
        ride.setStatus(RideStatus.COMPLETED);
        ride.setCompletedAt(LocalDateTime.now());
        driver.setAvailable(true);
        driver.setTotalRides(driver.getTotalRides() != null ? driver.getTotalRides() + 1 : 1);
        driver.setTotalEarnings(driver.getTotalEarnings() != null ? 
            driver.getTotalEarnings() + ride.getFare() : ride.getFare());
        driverRepository.save(driver);
        rideRepository.save(ride);
    }

    @Override
    public List<RideResponse> getDriverRides(Long driverId) {
        return rideRepository.findByDriverIdOrderByCreatedAtDesc(driverId)
            .stream().map(this::toDTO).collect(Collectors.toList());
    }

    private DriverDTO toDTO(Driver driver) {
        return DriverDTO.builder()
            .id(driver.getId())
            .name(driver.getName())
            .phone(driver.getPhone())
            .email(driver.getEmail())
            .licenseNumber(driver.getLicenseNumber())
            .vehicleType(driver.getVehicleType())
            .vehicleNumber(driver.getVehicleNumber())
            .rating(driver.getRating())
            .verified(driver.getVerified())
            .available(driver.getAvailable())
            .totalRides(driver.getTotalRides())
            .behaviourScore(driver.getBehaviourScore())
            .build();
    }

    private RideResponse toDTO(Ride ride) {
        return RideResponse.builder()
            .id(ride.getId())
            .userId(ride.getUser().getId())
            .userName(ride.getUser().getName())
            .driverId(ride.getDriver() != null ? ride.getDriver().getId() : null)
            .driverName(ride.getDriver() != null ? ride.getDriver().getName() : null)
            .pickupLocation(ride.getPickupLocation())
            .dropLocation(ride.getDropLocation())
            .rideType(ride.getRideType())
            .fare(ride.getFare())
            .distance(ride.getDistance())
            .status(ride.getStatus().name())
            .safetyScore(ride.getSafetyScore())
            .otp(ride.getOtp())
            .createdAt(ride.getCreatedAt())
            .completedAt(ride.getCompletedAt())
            .build();
    }
}
