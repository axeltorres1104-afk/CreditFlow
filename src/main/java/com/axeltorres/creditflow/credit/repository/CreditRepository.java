package com.axeltorres.creditflow.credit.repository;

import com.axeltorres.creditflow.credit.entity.CreditApplication;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface CreditRepository extends JpaRepository<CreditApplication, Long> {

    List<CreditApplication> findByCustomerId(Long customerId);
}
