package com.bookmyflight.backend.repository;

import com.bookmyflight.backend.model.SpecialDeal;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;

@Repository
public interface SpecialDealRepository extends JpaRepository<SpecialDeal, Long> {
    List<SpecialDeal> findByValidUntilAfter(LocalDateTime now);
}
