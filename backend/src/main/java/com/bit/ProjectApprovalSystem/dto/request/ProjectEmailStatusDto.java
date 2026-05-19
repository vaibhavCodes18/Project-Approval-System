package com.bit.ProjectApprovalSystem.dto.request;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@NoArgsConstructor
@AllArgsConstructor
@Getter
@Setter
public class ProjectEmailStatusDto {
    private String stdName;
    private String to;
    private String updatedByRole;
    private String updatedByName;
    private String status;
    private String projectTitle;
    private String remarks;
}
