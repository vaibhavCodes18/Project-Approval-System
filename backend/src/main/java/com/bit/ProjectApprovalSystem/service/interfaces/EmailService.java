package com.bit.ProjectApprovalSystem.service.interfaces;

import com.bit.ProjectApprovalSystem.dto.request.ProjectEmailStatusDto;
import com.bit.ProjectApprovalSystem.dto.request.ProjectEmailSubmittedDto;

public interface  EmailService {
  void sendHtmlVerificationEmail(String token, String to, String name);
  void sendProjectStatus(ProjectEmailStatusDto projectEmailStatusDto);
  void sendProjectSubmitted(ProjectEmailSubmittedDto projectEmailStatusDto);
}
