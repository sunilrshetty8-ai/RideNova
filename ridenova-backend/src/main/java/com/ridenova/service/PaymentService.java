package com.ridenova.service;

import com.ridenova.entity.Payment;
import com.ridenova.dto.PaymentRequest;

public interface PaymentService {
    Payment createPayment(PaymentRequest request);
    Payment getPaymentByRide(Long rideId);
}
