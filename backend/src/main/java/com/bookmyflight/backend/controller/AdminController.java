package com.bookmyflight.backend.controller;

import com.bookmyflight.backend.model.SpecialDeal;
import com.bookmyflight.backend.service.FlightService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/admin/deals")
public class AdminController {

    @Autowired
    private FlightService flightService;

    @GetMapping
    public List<SpecialDeal> getAllDeals() {
        return flightService.getAllDeals();
    }

    @PostMapping
    public SpecialDeal createDeal(@RequestBody SpecialDeal deal) {
        return flightService.saveDeal(deal);
    }

    @PutMapping("/{id}")
    public ResponseEntity<SpecialDeal> updateDeal(@PathVariable Long id, @RequestBody SpecialDeal dealDetails) {
        SpecialDeal deal = flightService.getDealById(id);
        deal.setDepartureCity(dealDetails.getDepartureCity());
        deal.setArrivalCity(dealDetails.getArrivalCity());
        deal.setCost(dealDetails.getCost());
        deal.setValidUntil(dealDetails.getValidUntil());
        return ResponseEntity.ok(flightService.saveDeal(deal));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteDeal(@PathVariable Long id) {
        flightService.deleteDeal(id);
        return ResponseEntity.noContent().build();
    }
}
