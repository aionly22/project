package com.nexaflow.workflow.repository;

import com.nexaflow.workflow.domain.WorkflowRecord;
import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;

public interface WorkflowRecordRepository extends JpaRepository<WorkflowRecord, String> {
    List<WorkflowRecord> findAllByOrderByCreatedAtDesc();
}
