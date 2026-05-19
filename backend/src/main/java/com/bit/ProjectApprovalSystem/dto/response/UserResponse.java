package com.bit.ProjectApprovalSystem.dto.response;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class UserResponse {
    private String id;

    private String name;

    private String email;

    private String department;

    private String enrollmentNo;

    private String role;

    private String status;
}
