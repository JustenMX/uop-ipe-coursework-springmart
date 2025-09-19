package com.backend.springmart.dao;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.backend.springmart.entity.SpringUser;

@Repository
public interface SpringUserRepository extends JpaRepository<SpringUser, Long> {

}
