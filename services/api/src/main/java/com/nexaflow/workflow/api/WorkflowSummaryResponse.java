package com.nexaflow.workflow.api;

import java.time.Instant;

public record WorkflowSummaryResponse(
    String id,
    String name,
    String summary,
    String status,
    boolean demo,
    int stepCount,
    Instant createdAt
) {}
