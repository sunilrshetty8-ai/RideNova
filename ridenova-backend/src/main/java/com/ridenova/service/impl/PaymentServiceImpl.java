package com.ridenova.service.impl;

import com.ridenova.dto.PaymentRequest;
import com.ridenova.entity.Payment;
import com.ridenova.entity.Payment.PaymentMethod;
import com.ridenova.entity.Payment.PaymentStatus;
import com.ridenova.entity.Ride;
import com.ridenova.exception.ResourceNotFoundException;
import com.ridenova.repository.PaymentRepository;
import com.ridenova.repository.RideRepository;
import com.ridenova.service.PaymentService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class PaymentServiceImpl implements PaymentService {

    private final PaymentRepository paymentRepository;
    private final RideRepository rideRepository;

    @Override
    public Payment createPayment(PaymentRequest request) {
        Ride ride = rideRepository.findById(request.getRideId())
            .orElseThrow(() -> new ResourceNotFoundException("Ride not found"));
        Payment payment = Payment.builder()
            .ride(ride)
            .amount(request.getAmount())
            .method(PaymentMethod.valueOf(request.getMethod()))
            .status(PaymentStatus.PAID)
            .build();
        return paymentRepository.save(payment);
    }

    @Override
    public Payment getPaymentByRide(Long rideId) {
        return paymentRepository.findByRideId(rideId)
            .orElseThrow(() -> new ResourceNotFoundException("Payment not found for ride: " + rideId));
    }
}
