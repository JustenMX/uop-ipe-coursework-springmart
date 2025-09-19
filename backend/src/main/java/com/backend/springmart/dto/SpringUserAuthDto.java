package com.backend.springmart.dto;

import java.util.Set;

import com.backend.springmart.entity.Role;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class SpringUserAuthDto {
    private Long userId;
    private String username;
    private String password;
    private Set<Role> authorities;
}
