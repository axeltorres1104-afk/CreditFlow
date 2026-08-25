package com.axeltorres.creditflow.credit.controller;

import com.axeltorres.creditflow.credit.dto.CreateCreditRequest;
import com.axeltorres.creditflow.credit.entity.CreditApplication;
import com.axeltorres.creditflow.credit.service.CreditService;
import com.axeltorres.creditflow.credit.entity.CreditStatus;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/credits")
@CrossOrigin(origins = {
    "http://127.0.0.1:5500",
    "http://localhost:5500"
})
public class CreditController {

    private final CreditService creditService;

    public CreditController(CreditService creditService) {
        this.creditService = creditService;
    }
@PostMapping
public ResponseEntity<CreditApplication> create(
        @RequestBody CreateCreditRequest request) {

    return creditService
            .create(
                    request.getCustomerId(),
                    request.getRequestedAmount(),
                    request.getTermMonths()
            )
            .map(application ->
                    ResponseEntity
                            .status(HttpStatus.CREATED)
                            .body(application)
            )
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
    @PatchMapping("/{id}/status")
public ResponseEntity<CreditApplication> updateStatus(
        @PathVariable Long id,
        @RequestParam CreditStatus status) {

    return creditService.updateStatus(id, status)
            .map(ResponseEntity::ok)
            .orElse(ResponseEntity.notFound().build());
}
@GetMapping("/customer/{customerId}")
public List<CreditApplication> findByCustomer(
        @PathVariable Long customerId) {

    return creditService.findByCustomerId(customerId);
}
}