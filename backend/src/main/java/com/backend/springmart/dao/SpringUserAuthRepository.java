package com.backend.springmart.dao;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.backend.springmart.entity.SpringUserAuth;

@Repository
public interface SpringUserAuthRepository extends JpaRepository<SpringUserAuth, Long> {
    Optional<SpringUserAuth> findByUsername(String username);
}
