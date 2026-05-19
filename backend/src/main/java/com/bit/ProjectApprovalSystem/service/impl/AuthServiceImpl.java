package com.bit.ProjectApprovalSystem.service.impl;

import com.bit.ProjectApprovalSystem.service.interfaces.EmailService;
import com.bit.ProjectApprovalSystem.entity.VerificationToken;
import com.bit.ProjectApprovalSystem.exception.AccessDeniedException;
import com.bit.ProjectApprovalSystem.repository.VerificationTokenRepository;
import com.bit.ProjectApprovalSystem.service.interfaces.VerificationService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import com.bit.ProjectApprovalSystem.dto.request.LoginRequest;
import com.bit.ProjectApprovalSystem.dto.request.RegisterRequest;
import com.bit.ProjectApprovalSystem.dto.response.AuthResponse;
import com.bit.ProjectApprovalSystem.dto.response.TokenResfreshResponse;
import com.bit.ProjectApprovalSystem.dto.response.UserResponse;
import com.bit.ProjectApprovalSystem.entity.RefreshToken;
import com.bit.ProjectApprovalSystem.entity.User;
import com.bit.ProjectApprovalSystem.enums.UserRole;
import com.bit.ProjectApprovalSystem.enums.UserStatus;
import com.bit.ProjectApprovalSystem.exception.BadCredentialsException;
import com.bit.ProjectApprovalSystem.exception.ResourceNotFoundException;
import com.bit.ProjectApprovalSystem.repository.RefreshTokenRepository;
import com.bit.ProjectApprovalSystem.repository.UserRepository;
import com.bit.ProjectApprovalSystem.security.JwtService;
import com.bit.ProjectApprovalSystem.service.interfaces.AuthService;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.UUID;

@Service
public class AuthServiceImpl implements AuthService {
    @Autowired
    private UserRepository userRepository;

    @Autowired
    private RefreshTokenRepository refreshTokenRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Autowired
    private JwtService jwtService;

    @Autowired
    private AuthenticationManager authenticationManager;

    @Autowired
    private VerificationTokenRepository verificationTokenRepository;

    @Autowired
    private VerificationService verificationService;

    @Override
    public UserResponse saveStudent(RegisterRequest registerRequest) {
        User user = new User();
        user.setName(registerRequest.getName());
        user.setEmail(registerRequest.getEmail());
        user.setDepartment(registerRequest.getDepartment());
        user.setEnrollmentNo(registerRequest.getEnrollmentNo());
        user.setPassword(passwordEncoder.encode(registerRequest.getPassword()));
        user.setRole(UserRole.STUDENT);
        user.setUserStatus(UserStatus.PENDING);

        User savedUser = userRepository.save(user);

//        send verification email
        verificationService.sendVerification(savedUser);

        UserResponse response = new UserResponse();


        response.setId(savedUser.getId().toString());
        response.setName(savedUser.getName());
        response.setEmail(savedUser.getEmail());
        response.setDepartment(savedUser.getDepartment());
        response.setEnrollmentNo(savedUser.getEnrollmentNo());
        response.setRole(savedUser.getRole().name());
        response.setStatus(savedUser.getUserStatus().name());

        return response;
    }



    @Override
    public AuthResponse login(LoginRequest loginRequest) {

        User user = userRepository.findByEmail(loginRequest.getEmail())
                .orElseThrow(() -> new ResourceNotFoundException("Users with this email is invalid."));

        if (user.getUserStatus() != UserStatus.ACTIVE) {
            throw new AccessDeniedException("Please verify your email first");
        }

        Authentication authentication = authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(loginRequest.getEmail(), loginRequest.getPassword()));

        if (!authentication.isAuthenticated()) {
            throw new BadCredentialsException("Users credentials are invalid.");
        }

        String accessToken = jwtService.generateAccessToken(user.getId().toString(), user.getEmail(),
                user.getRole().name());
        String refreshToken = jwtService.generateRefreshToken(user.getEmail());

        RefreshToken rt = new RefreshToken();
        rt.setToken(refreshToken);
        rt.setUserId(user.getId());
        rt.setRevoked(false);
        refreshTokenRepository.save(rt);

        UserResponse userResponse = new UserResponse();
        userResponse.setId(user.getId().toString());
        userResponse.setName(user.getName());
        userResponse.setEmail(user.getEmail());
        userResponse.setDepartment(user.getDepartment());
        userResponse.setEnrollmentNo(user.getEnrollmentNo());
        userResponse.setRole(user.getRole().name());

        userResponse.setStatus(user.getUserStatus().name());

        return AuthResponse.builder()
                .accessToken(accessToken)
                .refreshToken(refreshToken)
                .user(userResponse)
                .build();
    }

    @Override
    public void logout(String refreshToken) {
        if (refreshToken == null) {
            throw new BadCredentialsException("Refresh token is required for logout");
        }

        RefreshToken rfToken = refreshTokenRepository.findByToken(refreshToken)
                .orElseThrow(() -> new ResourceNotFoundException("Invalid refresh token"));

        rfToken.setRevoked(true);
        refreshTokenRepository.save(rfToken);
    }

    @Override
    public TokenResfreshResponse refreshToken(String refreshToken) {
        try {
            RefreshToken dbToken = refreshTokenRepository.findByToken(refreshToken)
                    .orElseThrow(() -> new BadCredentialsException("Refresh token not found in database"));

            if (dbToken.isRevoked()) {
                throw new BadCredentialsException("Refresh token has been revoked.");
            }

            String email = jwtService.extractEmail(refreshToken);

            if (email != null) {
                User user = userRepository.findByEmail(email)
                        .orElseThrow(() -> new ResourceNotFoundException("User not found"));

                // Extra security check: does the DB token actually match the user inside the
                // payload?
                if (!dbToken.getUserId().equals(user.getId())) {
                    dbToken.setRevoked(true);
                    refreshTokenRepository.save(dbToken);
                    throw new BadCredentialsException("Token compromised");
                }

                if (jwtService.isRefreshTokenValid(refreshToken, user.getEmail())) {
                    String newAccessToken = jwtService.generateAccessToken(user.getId().toString(), user.getEmail(),
                            user.getRole().name());
                    String newRefreshTokenString = jwtService.generateRefreshToken(user.getEmail());

                    dbToken.setRevoked(true);
                    refreshTokenRepository.save(dbToken);

                    RefreshToken newRefreshToken = new RefreshToken();
                    newRefreshToken.setToken(newRefreshTokenString);
                    newRefreshToken.setUserId(user.getId());
                    refreshTokenRepository.save(newRefreshToken);

                    return new TokenResfreshResponse(newAccessToken, newRefreshTokenString);
                } else {
                    dbToken.setRevoked(true);
                    refreshTokenRepository.save(dbToken);
                }
            }
        } catch (Exception e) {
            throw new BadCredentialsException("Invalid or expired refresh token: " + e.getMessage());
        }

        throw new BadCredentialsException("Invalid refresh token");
    }

    @Override
    public UserResponse userProfile() {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();

        String userEmail = authentication.getName();

        User user = userRepository.findByEmail(userEmail)
                .orElseThrow(() -> new ResourceNotFoundException("User not found with this id."));

        return UserResponse.builder()
                .id(user.getId().toString())
                .email(user.getEmail())
                .name(user.getName())
                .department(user.getDepartment())
                .enrollmentNo(user.getEnrollmentNo())
                .role(user.getRole().name())
                .status(user.getUserStatus().name())
                .build();
    }

    @Override
    @Transactional
    public String verifyUserByEmail(String token) {

        VerificationToken verificationToken = verificationTokenRepository.findByToken(token)
                .orElseThrow(() -> new ResourceNotFoundException("Invalid token"));

        if (verificationToken.isUsed()) {
            throw new BadCredentialsException("Token already used");
        }

        if (verificationToken.getExpiryDate().isBefore(LocalDateTime.now())) {
            throw new BadCredentialsException("Token expired");
        }

        User vToken = userRepository.findById(verificationToken.getUserId())
                .orElseThrow(() -> new ResourceNotFoundException("Invalid token"));

        vToken.setUserStatus(UserStatus.ACTIVE);
        userRepository.save(vToken);

        verificationToken.setUsed(true);
        verificationTokenRepository.save(verificationToken);



        return "Account verified successfully!";
    }
}
