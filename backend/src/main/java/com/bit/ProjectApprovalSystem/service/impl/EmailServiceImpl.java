package com.bit.ProjectApprovalSystem.service.impl;

import com.bit.ProjectApprovalSystem.dto.request.ProjectEmailStatusDto;
import com.bit.ProjectApprovalSystem.dto.request.ProjectEmailSubmittedDto;
import com.bit.ProjectApprovalSystem.exception.EmailSendsToFailException;
import com.bit.ProjectApprovalSystem.service.interfaces.EmailService;
import jakarta.mail.internet.MimeMessage;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.mail.javamail.MimeMessageHelper;
import org.springframework.stereotype.Service;
import org.thymeleaf.TemplateEngine;
import org.thymeleaf.context.Context;

import java.time.LocalDate;

@Service
public class EmailServiceImpl implements EmailService {

   @Autowired
   private JavaMailSender javaMailSender;

   @Autowired
   private TemplateEngine templateEngine;


   @Override
   public void sendHtmlVerificationEmail(String token, String to, String name) {
      try{
         // 🔹 1. Prepare Thymeleaf context
         Context context = new Context();
         context.setVariable("name", name);
         context.setVariable("verificationLink", "http://localhost:8080/api/v1/auth/verify?token="+token);

         // 🔹 2. Process template
         String html = templateEngine.process("verify-account", context);


         // 🔹 3. Create email
         MimeMessage mimeMessage = javaMailSender.createMimeMessage();
         MimeMessageHelper mimeMailMessage = new MimeMessageHelper(mimeMessage, true);

         mimeMailMessage.setTo(to);
         mimeMailMessage.setSubject("Please verify your email for Project Approval System");
         mimeMailMessage.setText(html, true);

         // 🔹 4. Send
         javaMailSender.send(mimeMessage);
      }catch (Exception e){
         throw new EmailSendsToFailException("Failed to send simple email");
      }
   }

   @Override
   public void sendProjectStatus(ProjectEmailStatusDto projectEmailStatusDto) {
      try{
         // 🔹 1. Prepare Thymeleaf context
         Context context = getContext(projectEmailStatusDto);

         // 🔹 2. Process template
         String html = templateEngine.process("project-status", context);

         // 🔹 3. Create email
         MimeMessage mimeMessage = javaMailSender.createMimeMessage();
         MimeMessageHelper mimeMailMessage = new MimeMessageHelper(mimeMessage, true);

         mimeMailMessage.setTo(projectEmailStatusDto.getTo());
         mimeMailMessage.setSubject("[Project Approval System] " + projectEmailStatusDto.getProjectTitle() + " - " + projectEmailStatusDto.getStatus());
         mimeMailMessage.setText(html, true);

         // 🔹 4. Send
         javaMailSender.send(mimeMessage);
      }catch (Exception e){
         throw new EmailSendsToFailException("Failed to send simple email");
      }
   }

   @Override
   public void sendProjectSubmitted(ProjectEmailSubmittedDto projectEmailStatusDto) {
      try{
         // 🔹 1. Prepare Thymeleaf context
         Context context = new Context();
         context.setVariable("name", projectEmailStatusDto.getStdName());
         context.setVariable("projectTitle", projectEmailStatusDto.getProjectTitle());
         context.setVariable("guideName", projectEmailStatusDto.getGuideName());
         context.setVariable("submittedDate", LocalDate.now().toString());


         // 🔹 2. Process template
         String html = templateEngine.process("project-submitted", context);

         // 🔹 3. Create email
         MimeMessage mimeMessage = javaMailSender.createMimeMessage();
         MimeMessageHelper mimeMailMessage = new MimeMessageHelper(mimeMessage, true);

         mimeMailMessage.setTo(projectEmailStatusDto.getTo());
         mimeMailMessage.setSubject("[Project Approval System] Your Project Has Been Submitted Successfully");
         mimeMailMessage.setText(html, true);

         // 🔹 4. Send
         javaMailSender.send(mimeMessage);
      }catch (Exception e){
         throw new EmailSendsToFailException("Failed to send simple email");
      }
   }

   private static Context getContext(ProjectEmailStatusDto projectEmailStatusDto) {
      Context context = new Context();
      context.setVariable("name", projectEmailStatusDto.getStdName());
      context.setVariable("projectTitle", projectEmailStatusDto.getProjectTitle());
      context.setVariable("status", projectEmailStatusDto.getStatus());
      context.setVariable("updatedByRole", projectEmailStatusDto.getUpdatedByRole());
      context.setVariable("updatedByName", projectEmailStatusDto.getUpdatedByName());
      context.setVariable("remarks", projectEmailStatusDto.getRemarks());
      return context;
   }
}
