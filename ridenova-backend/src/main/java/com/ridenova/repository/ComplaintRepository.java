package com.ridenova.repository;

import com.ridenova.entity.Complaint;
import com.ridenova.entity.Complaint.ComplaintStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface ComplaintRepository extends JpaRepository<Complaint, Long> {
    List<Complaint> findByStatus(ComplaintStatus status);
}
