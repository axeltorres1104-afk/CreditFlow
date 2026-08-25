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

    if (requestedAmount == null || requestedAmount.compareTo(BigDecimal.ZERO) <= 0) {
        throw new IllegalArgumentException("El monto solicitado debe ser mayor a 0");
    }

    if (termMonths == null || termMonths <= 0) {
        throw new IllegalArgumentException("El plazo debe ser mayor a 0 meses");
    }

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
    public Optional<CreditApplication> updateStatus(
        Long id,
        CreditStatus newStatus) {

    Optional<CreditApplication> applicationOptional =
            creditRepository.findById(id);

    if (applicationOptional.isEmpty()) {
        return Optional.empty();
    }

    CreditApplication application = applicationOptional.get();

    if (application.getStatus() != CreditStatus.PENDING) {
        throw new IllegalArgumentException(
                "Solo se puede modificar una solicitud pendiente"
        );
    }

    if (newStatus == CreditStatus.PENDING) {
        throw new IllegalArgumentException(
                "La solicitud debe ser aprobada o rechazada"
        );
    }

    application.setStatus(newStatus);

    return Optional.of(creditRepository.save(application));
}
public List<CreditApplication> findByCustomerId(Long customerId) {
    return creditRepository.findByCustomerId(customerId);
}
}
