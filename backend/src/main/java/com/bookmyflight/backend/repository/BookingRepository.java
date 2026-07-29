package com.bookmyflight.backend.repository;

import com.bookmyflight.backend.model.Booking;
import org.springframework.data.jpa.repository.EntityGraph;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface BookingRepository extends JpaRepository<Booking, Long> {

    @EntityGraph(attributePaths = "specialDeal")
    List<Booking> findByPhoneNumber(String phoneNumber);
}
