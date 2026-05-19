package com.bit.ProjectApprovalSystem.utils;


import org.springframework.stereotype.Service;

import java.util.UUID;

@Service
public class TokenUtil {
    public static String generateVerificationToken() {
        return UUID.randomUUID().toString();
    }
}
