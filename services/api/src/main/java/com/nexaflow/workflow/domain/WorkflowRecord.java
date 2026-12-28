package com.nexaflow.workflow.domain;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.PrePersist;
import jakarta.persistence.Table;
import java.time.Instant;

@Entity
@Table(name = "workflow_definitions")
public class WorkflowRecord {
    @Id
    private String id;

    @Column(nullable = false, length = 180)
    private String name;

    @Column(nullable = false, length = 4000)
    private String prompt;

    @Column(nullable = false, length = 20)
    private String status;

    @Column(nullable = false, columnDefinition = "text")
    private String definitionJson;

    @Column(nullable = false, updatable = false)
    private Instant createdAt;

    protected WorkflowRecord() {}

    public WorkflowRecord(String id, String name, String prompt, String status, String definitionJson) {
        this.id = id;
        this.name = name;
        this.prompt = prompt;
        this.status = status;
        this.definitionJson = definitionJson;
    }

    @PrePersist
    void onCreate() {
        if (createdAt == null) createdAt = Instant.now();
    }

    public String getId() { return id; }
    public String getName() { return name; }
    public String getPrompt() { return prompt; }
    public String getStatus() { return status; }
    public String getDefinitionJson() { return definitionJson; }
    public Instant getCreatedAt() { return createdAt; }
}
