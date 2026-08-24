package com.axeltorres.creditflow.credit.service;

import com.axeltorres.creditflow.credit.entity.CreditApplication;
import com.axeltorres.creditflow.credit.entity.CreditStatus;
import com.axeltorres.creditflow.credit.repository.CreditRepository;
import com.axeltorres.creditflow.customer.entity.Customer;
import com.axeltorres.creditflow.customer.repository.CustomerRepository;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.util.List;
import java.util.Optional;

@Service
public class CreditService {

    private final CreditRepository creditRepository;
    private final CustomerRepository customerRepository;

    public CreditService(
            CreditRepository creditRepository,
            CustomerRepository customerRepository) {
        this.creditRepository = creditRepository;
        this.customerRepository = customerRepository;
    }

    public Optional<CreditApplication> create(
            Long customerId,
            BigDecimal requestedAmount,
            Integer termMonths) {

        Optional<Customer> customerOptional =
                customerRepository.findById(customerId);

        if (customerOptional.isEmpty()) {
            return Optional.empty();
        }

        BigDecimal interestRate = new BigDecimal("55.00");

        BigDecimal totalInterest = requestedAmount
                .multiply(interestRate)
                .divide(new BigDecimal("100"), 2, RoundingMode.HALF_UP);

        BigDecimal totalAmount = requestedAmount.add(totalInterest);

        BigDecimal estimatedInstallment = totalAmount
                .divide(
                        BigDecimal.valueOf(termMonths),
                        2,
                        RoundingMode.HALF_UP
                );

        CreditApplication application = CreditApplication.builder()
                .customer(customerOptional.get())
                .requestedAmount(requestedAmount)
                .termMonths(termMonths)
                .interestRate(interestRate)
                .estimatedInstallment(estimatedInstallment)
                .status(CreditStatus.PENDING)
                .build();

        return Optional.of(creditRepository.save(application));
    }

    public List<CreditApplication> findAll() {
        return creditRepository.findAll();
    }

    public Optional<CreditApplication> findById(Long id) {
        return creditRepository.findById(id);
    }
}
