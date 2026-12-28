package com.nexaflow.workflow.service;

import static org.assertj.core.api.Assertions.assertThat;

import com.nexaflow.workflow.api.WorkflowDesignRequest;
import org.junit.jupiter.api.Test;

class WorkflowDesignServiceTest {
    private final WorkflowDesignService service = new WorkflowDesignService();

    @Test
    void createsEmailWorkflowWithHumanApproval() {
        var result = service.design(new WorkflowDesignRequest("Traiter les e-mails commerciaux entrants"));

        assertThat(result.demo()).isTrue();
        assertThat(result.steps()).hasSize(5);
        assertThat(result.steps()).anyMatch(step -> step.type().equals("APPROVAL"));
        assertThat(result.steps().get(0).type()).isEqualTo("TRIGGER");
    }

    @Test
    void createsDocumentWorkflow() {
        var result = service.design(new WorkflowDesignRequest("Analyser et valider les factures fournisseurs"));

        assertThat(result.steps()).anyMatch(step -> step.name().equals("Extraire les données"));
    }
}
