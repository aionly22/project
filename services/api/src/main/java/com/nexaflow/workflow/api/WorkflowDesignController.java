package com.nexaflow.workflow.api;

import com.nexaflow.workflow.service.WorkflowDesignService;
import com.nexaflow.workflow.service.WorkflowPersistenceService;
import jakarta.validation.Valid;
import java.util.List;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.server.ResponseStatusException;

@RestController
@RequestMapping("/api/workflows")
public class WorkflowDesignController {
    private final WorkflowDesignService workflowDesignService;
    private final WorkflowPersistenceService workflowPersistenceService;

    public WorkflowDesignController(
        WorkflowDesignService workflowDesignService,
        WorkflowPersistenceService workflowPersistenceService
    ) {
        this.workflowDesignService = workflowDesignService;
        this.workflowPersistenceService = workflowPersistenceService;
    }

    @PostMapping("/design")
    @ResponseStatus(HttpStatus.OK)
    public WorkflowDesignResponse design(@Valid @RequestBody WorkflowDesignRequest request) {
        WorkflowDesignResponse definition = workflowDesignService.design(request);
        return workflowPersistenceService.save(request.prompt().trim(), definition);
    }

    @GetMapping
    public List<WorkflowSummaryResponse> list() {
        return workflowPersistenceService.list();
    }

    @GetMapping("/{id}")
    public WorkflowDesignResponse find(@PathVariable String id) {
        return workflowPersistenceService.find(id)
            .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Workflow introuvable."));
    }
}
