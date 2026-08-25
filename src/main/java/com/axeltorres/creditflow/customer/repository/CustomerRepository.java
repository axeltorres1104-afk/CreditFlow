package com.axeltorres.creditflow.customer.repository;

import com.axeltorres.creditflow.customer.entity.Customer;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface CustomerRepository extends JpaRepository<Customer, Long> {
    
    Optional<Customer> findByDocumentNumber(String documentNumber);

    Optional<Customer> findByEmail(String email);

    boolean existsByDocumentNumber(String documentNumber);

    boolean existsByEmail(String email);
}