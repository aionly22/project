package com.nexaflow.workflow.api;

import com.nexaflow.workflow.service.WorkflowDesignService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/workflows")
public class WorkflowDesignController {
    private final WorkflowDesignService workflowDesignService;

    public WorkflowDesignController(WorkflowDesignService workflowDesignService) {
        this.workflowDesignService = workflowDesignService;
    }

    @PostMapping("/design")
    @ResponseStatus(HttpStatus.OK)
    public WorkflowDesignResponse design(@Valid @RequestBody WorkflowDesignRequest request) {
        return workflowDesignService.design(request);
    }
}
