package com.ridenova.repository;

import com.ridenova.entity.Ride;
import com.ridenova.entity.Ride.RideStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface RideRepository extends JpaRepository<Ride, Long> {
    List<Ride> findByUserIdOrderByCreatedAtDesc(Long userId);
    List<Ride> findByDriverIdOrderByCreatedAtDesc(Long driverId);
    List<Ride> findByStatus(RideStatus status);
}
