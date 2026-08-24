package com.axeltorres.creditflow.credit.controller;

import com.axeltorres.creditflow.credit.entity.CreditApplication;
import com.axeltorres.creditflow.credit.service.CreditService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;
import java.util.List;

@RestController
@RequestMapping("/api/credits")
public class CreditController {

    private final CreditService creditService;

    public CreditController(CreditService creditService) {
        this.creditService = creditService;
    }

    @PostMapping
    public ResponseEntity<CreditApplication> create(
            @RequestParam Long customerId,
            @RequestParam BigDecimal requestedAmount,
            @RequestParam Integer termMonths) {

        return creditService
                .create(customerId, requestedAmount, termMonths)
                .map(application ->
                        ResponseEntity.status(HttpStatus.CREATED).body(application))
                .orElse(ResponseEntity.notFound().build());
    }

    @GetMapping
    public List<CreditApplication> findAll() {
        return creditService.findAll();
    }

    @GetMapping("/{id}")
    public ResponseEntity<CreditApplication> findById(@PathVariable Long id) {
        return creditService.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }
}