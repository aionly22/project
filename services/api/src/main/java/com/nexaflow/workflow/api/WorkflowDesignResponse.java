package com.nexaflow.workflow.api;

import java.util.List;

public record WorkflowDesignResponse(
    String id,
    String name,
    String summary,
    String status,
    boolean demo,
    List<WorkflowStep> steps,
    List<String> assumptions,
    List<String> approvalPoints
) {
    public record WorkflowStep(
        int position,
        String name,
        String description,
        String type,
        String output
    ) {}
}
