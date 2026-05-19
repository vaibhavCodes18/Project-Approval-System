package com.bit.ProjectApprovalSystem.repository;

import com.bit.ProjectApprovalSystem.entity.VerificationToken;
import org.bson.types.ObjectId;
import org.springframework.data.mongodb.repository.MongoRepository;

import java.util.Optional;

public interface VerificationTokenRepository extends MongoRepository<VerificationToken, ObjectId> {
    Optional<VerificationToken> findByToken(String token);
}
