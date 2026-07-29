package com.bookmyflight.backend.controller;

import com.bookmyflight.backend.model.Booking;
import com.bookmyflight.backend.model.SpecialDeal;
import com.bookmyflight.backend.service.FlightService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/customer")
public class CustomerController {

    @Autowired
    private FlightService flightService;

    @GetMapping("/deals")
    public List<SpecialDeal> getValidDeals() {
        return flightService.getValidDeals();
    }

    @PostMapping("/book/{dealId}")
    public ResponseEntity<?> bookDeal(@PathVariable Long dealId, @RequestBody Map<String, String> payload) {
        String phoneNumber = payload.get("phoneNumber");
        if (phoneNumber == null || phoneNumber.trim().isEmpty()) {
            return ResponseEntity.badRequest().body("Phone number is required");
        }
        
        try {
            Booking booking = flightService.bookDeal(dealId, phoneNumber);
            return ResponseEntity.ok(booking);
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

    @GetMapping("/bookings")
    public ResponseEntity<List<Booking>> getCustomerBookings(@RequestParam String phoneNumber) {
        if (phoneNumber == null || phoneNumber.trim().isEmpty()) {
            return ResponseEntity.badRequest().build();
        }
        return ResponseEntity.ok(flightService.getBookingsByPhoneNumber(phoneNumber));
    }
}
