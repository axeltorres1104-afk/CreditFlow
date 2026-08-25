package com.axeltorres.creditflow.customer.service;

import com.axeltorres.creditflow.customer.entity.Customer;
import com.axeltorres.creditflow.customer.repository.CustomerRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class CustomerService {

    private final CustomerRepository customerRepository;

    public CustomerService(CustomerRepository customerRepository) {
        this.customerRepository = customerRepository;
    }
 
    public Customer create(Customer customer) {

    if (customerRepository.existsByDocumentNumber(customer.getDocumentNumber())) {
        throw new IllegalArgumentException(
                "Ya existe un cliente con ese número de documento"
        );
    }

    if (customerRepository.existsByEmail(customer.getEmail())) {
        throw new IllegalArgumentException(
                "Ya existe un cliente con ese email"
        );
    }
    return customerRepository.save(customer);
}
    public List<Customer> findAll() {
        return customerRepository.findAll();
    }

    public Optional<Customer> findById(Long id) {
        return customerRepository.findById(id);
    }
}