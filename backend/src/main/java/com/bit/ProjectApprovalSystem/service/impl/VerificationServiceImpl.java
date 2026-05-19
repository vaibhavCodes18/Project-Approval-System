package com.bit.ProjectApprovalSystem.service.impl;

import com.bit.ProjectApprovalSystem.entity.User;
import com.bit.ProjectApprovalSystem.entity.VerificationToken;
import com.bit.ProjectApprovalSystem.repository.VerificationTokenRepository;
import com.bit.ProjectApprovalSystem.service.interfaces.EmailService;
import com.bit.ProjectApprovalSystem.service.interfaces.VerificationService;
import com.bit.ProjectApprovalSystem.utils.TokenUtil;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;

@Service
public class VerificationServiceImpl implements VerificationService {

    private final VerificationTokenRepository verificationTokenRepository;
    private final EmailService emailService;

    public VerificationServiceImpl(VerificationTokenRepository verificationTokenRepository, EmailService emailService) {
        this.verificationTokenRepository = verificationTokenRepository;
        this.emailService = emailService;
    }

    @Override
    @Transactional
    public void sendVerification(User user) {
        String token = TokenUtil.generateVerificationToken();

        VerificationToken vt = new VerificationToken();
        vt.setToken(token);
        vt.setUserId(user.getId());
        vt.setExpiryDate(LocalDateTime.now().plusHours(1));
        vt.setUsed(false);
        verificationTokenRepository.save(vt);

        System.out.println(user.getEmail());

        emailService.sendHtmlVerificationEmail(token, user.getEmail(), user.getName());
    }
}
