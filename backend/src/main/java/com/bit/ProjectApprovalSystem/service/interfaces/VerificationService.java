package com.bit.ProjectApprovalSystem.service.interfaces;

import com.bit.ProjectApprovalSystem.entity.User;

public interface VerificationService {
    void sendVerification(User user);
}
