package com.bit.ProjectApprovalSystem.dto.request;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@NoArgsConstructor
@AllArgsConstructor
@Getter
@Setter
public class ProjectEmailSubmittedDto {
    private String stdName;
    private String to;
    private String guideName;
    private String submittedDate;
    private String projectTitle;
}
