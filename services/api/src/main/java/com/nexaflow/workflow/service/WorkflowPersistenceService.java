package com.nexaflow.workflow.service;

import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.nexaflow.workflow.api.WorkflowDesignResponse;
import com.nexaflow.workflow.api.WorkflowSummaryResponse;
import com.nexaflow.workflow.domain.WorkflowRecord;
import com.nexaflow.workflow.repository.WorkflowRecordRepository;
import java.util.List;
import java.util.Optional;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class WorkflowPersistenceService {
    private final WorkflowRecordRepository repository;
    private final ObjectMapper objectMapper;

    public WorkflowPersistenceService(WorkflowRecordRepository repository, ObjectMapper objectMapper) {
        this.repository = repository;
        this.objectMapper = objectMapper;
    }

    @Transactional
    public WorkflowDesignResponse save(String prompt, WorkflowDesignResponse definition) {
        try {
            String json = objectMapper.writeValueAsString(definition);
            repository.save(new WorkflowRecord(
                definition.id(),
                definition.name(),
                prompt,
                definition.status(),
                json
            ));
            return definition;
        } catch (JsonProcessingException exception) {
            throw new IllegalStateException("Impossible d'enregistrer la définition du workflow.", exception);
        }
    }

    @Transactional(readOnly = true)
    public List<WorkflowSummaryResponse> list() {
        return repository.findAllByOrderByCreatedAtDesc().stream()
            .map(record -> {
                WorkflowDesignResponse definition = readDefinition(record);
                return new WorkflowSummaryResponse(
                    definition.id(),
                    definition.name(),
                    definition.summary(),
                    definition.status(),
                    definition.demo(),
                    definition.steps().size(),
                    record.getCreatedAt()
                );
            })
            .toList();
    }

    @Transactional(readOnly = true)
    public Optional<WorkflowDesignResponse> find(String id) {
        return repository.findById(id).map(this::readDefinition);
    }

    private WorkflowDesignResponse readDefinition(WorkflowRecord record) {
        try {
            return objectMapper.readValue(record.getDefinitionJson(), WorkflowDesignResponse.class);
        } catch (JsonProcessingException exception) {
            throw new IllegalStateException("La définition enregistrée du workflow est illisible.", exception);
        }
    }
}
