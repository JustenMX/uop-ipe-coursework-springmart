package com.backend.springmart.dto;

import com.backend.springmart.entity.SpringUserAuth;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class LoginResponseDto {
    private SpringUserAuth springUserAuth;
    private String jwt;
}
