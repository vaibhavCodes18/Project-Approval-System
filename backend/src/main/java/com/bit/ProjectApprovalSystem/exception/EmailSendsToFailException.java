package com.bit.ProjectApprovalSystem.exception;

public class EmailSendsToFailException extends RuntimeException{
    public EmailSendsToFailException(String message) {
        super(message);
    }
}
