package com.ridenova.service.impl;

import com.ridenova.dto.DashboardStats;
import com.ridenova.dto.DriverDTO;
import com.ridenova.dto.UserProfileDTO;
import com.ridenova.entity.Complaint.ComplaintStatus;
import com.ridenova.entity.Driver;
import com.ridenova.entity.User;
import com.ridenova.exception.ResourceNotFoundException;
import com.ridenova.repository.ComplaintRepository;
import com.ridenova.repository.DriverRepository;
import com.ridenova.repository.RideRepository;
import com.ridenova.repository.UserRepository;
import com.ridenova.service.AdminService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class AdminServiceImpl implements AdminService {

    private final UserRepository userRepository;
    private final DriverRepository driverRepository;
    private final RideRepository rideRepository;
    private final ComplaintRepository complaintRepository;

    @Override
    public DashboardStats getDashboardStats() {
        return DashboardStats.builder()
            .totalUsers(userRepository.count())
            .totalDrivers(driverRepository.count())
            .totalRides(rideRepository.count())
            .totalRevenue(0)
            .pendingVerifications(driverRepository.findByVerifiedFalse().size())
            .openComplaints(complaintRepository.findByStatus(ComplaintStatus.OPEN).size())
            .build();
    }

    @Override
    public List<UserProfileDTO> getAllUsers() {
        return userRepository.findAll().stream()
            .map(this::toUserDTO).collect(Collectors.toList());
    }

    @Override
    public List<DriverDTO> getAllDrivers() {
        return driverRepository.findAll().stream()
            .map(this::toDriverDTO).collect(Collectors.toList());
    }

    @Override
    @Transactional
    public void verifyDriver(Long driverId) {
        Driver driver = driverRepository.findById(driverId)
            .orElseThrow(() -> new ResourceNotFoundException("Driver not found with id: " + driverId));
        driver.setVerified(true);
        driverRepository.save(driver);
    }

    private UserProfileDTO toUserDTO(User user) {
        return UserProfileDTO.builder()
            .id(user.getId())
            .name(user.getName())
            .email(user.getEmail())
            .phone(user.getPhone())
            .role(user.getRole().name())
            .createdAt(user.getCreatedAt())
            .build();
    }

    private DriverDTO toDriverDTO(Driver driver) {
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
}
