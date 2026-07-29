package com.bookmyflight.backend.service;

import com.bookmyflight.backend.model.Booking;
import com.bookmyflight.backend.model.SpecialDeal;
import com.bookmyflight.backend.repository.BookingRepository;
import com.bookmyflight.backend.repository.SpecialDealRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class FlightService {

    @Autowired
    private SpecialDealRepository specialDealRepository;

    @Autowired
    private BookingRepository bookingRepository;

    // Admin: Get all deals
    public List<SpecialDeal> getAllDeals() {
        return specialDealRepository.findAll();
    }

    // Customer: Get only valid deals
    public List<SpecialDeal> getValidDeals() {
        return specialDealRepository.findByValidUntilAfter(LocalDateTime.now());
    }

    // Admin: Create or update deal
    public SpecialDeal saveDeal(SpecialDeal deal) {
        return specialDealRepository.save(deal);
    }

    // Admin: Get deal by id
    public SpecialDeal getDealById(Long id) {
        return specialDealRepository.findById(id).orElseThrow(() -> new RuntimeException("Deal not found"));
    }

    // Admin: Delete deal
    public void deleteDeal(Long id) {
        specialDealRepository.deleteById(id);
    }

    // Customer: Book deal
    public Booking bookDeal(Long dealId, String phoneNumber) {
        SpecialDeal deal = getDealById(dealId);
        if (deal.getValidUntil().isBefore(LocalDateTime.now())) {
            throw new RuntimeException("Sorry, this deal has expired.");
        }
        
        Booking booking = Booking.builder()
                .specialDeal(deal)
                .phoneNumber(phoneNumber)
                .bookingTime(LocalDateTime.now())
                .build();
                
        return bookingRepository.save(booking);
    }

    // Customer: Get bookings by phone number
    public List<Booking> getBookingsByPhoneNumber(String phoneNumber) {
        return bookingRepository.findByPhoneNumber(phoneNumber);
    }
}
