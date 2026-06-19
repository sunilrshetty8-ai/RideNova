package com.ridenova.repository;

import com.ridenova.entity.Driver;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import java.util.Optional;

public interface DriverRepository extends JpaRepository<Driver, Long> {
    List<Driver> findByAvailableTrue();
    List<Driver> findByVerifiedFalse();
    Optional<Driver> findByEmail(String email);
}
