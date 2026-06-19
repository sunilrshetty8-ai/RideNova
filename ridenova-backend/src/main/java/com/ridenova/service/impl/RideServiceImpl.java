package com.ridenova.service.impl;

import com.ridenova.dto.RideRequest;
import com.ridenova.dto.RideResponse;
import com.ridenova.entity.Ride;
import com.ridenova.entity.Ride.RideStatus;
import com.ridenova.entity.User;
import com.ridenova.exception.ResourceNotFoundException;
import com.ridenova.repository.RideRepository;
import com.ridenova.repository.UserRepository;
import com.ridenova.service.RideService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.List;
import java.util.Random;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class RideServiceImpl implements RideService {

    private final RideRepository rideRepository;
    private final UserRepository userRepository;
    private final Random random = new Random();

    @Override
    @Transactional
    public RideResponse bookRide(RideRequest request) {
        User user = userRepository.findById(request.getUserId())
            .orElseThrow(() -> new ResourceNotFoundException("User not found"));

        String otp = String.format("%04d", random.nextInt(10000));
        int safetyScore = 60 + random.nextInt(39);

        Ride ride = Ride.builder()
            .user(user)
            .pickupLocation(request.getPickupLocation())
            .dropLocation(request.getDropLocation())
            .rideType(request.getRideType())
            .fare(50.0 + random.nextDouble() * 450)
            .distance(2.0 + random.nextDouble() * 28)
            .status(RideStatus.REQUESTED)
            .safetyScore(safetyScore)
            .otp(otp)
            .build();

        ride = rideRepository.save(ride);
        return toDTO(ride);
    }

    @Override
    public List<RideResponse> getRidesByUser(Long userId) {
        return rideRepository.findByUserIdOrderByCreatedAtDesc(userId)
            .stream().map(this::toDTO).collect(Collectors.toList());
    }

    @Override
    public RideResponse getRideById(Long rideId) {
        Ride ride = rideRepository.findById(rideId)
            .orElseThrow(() -> new ResourceNotFoundException("Ride not found with id: " + rideId));
        return toDTO(ride);
    }

    @Override
    @Transactional
    public void cancelRide(Long rideId) {
        Ride ride = rideRepository.findById(rideId)
            .orElseThrow(() -> new ResourceNotFoundException("Ride not found with id: " + rideId));
        if (ride.getStatus() != RideStatus.REQUESTED) {
            throw new IllegalStateException("Cannot cancel ride in " + ride.getStatus() + " status");
        }
        ride.setStatus(RideStatus.CANCELLED);
        rideRepository.save(ride);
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
