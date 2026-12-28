package com.nexaflow.workflow.service;

import com.nexaflow.workflow.api.WorkflowDesignRequest;
import com.nexaflow.workflow.api.WorkflowDesignResponse;
import java.util.List;
import java.util.Locale;
import java.util.UUID;
import org.springframework.stereotype.Service;

@Service
public class WorkflowDesignService {

    /**
     * Deterministic demo planner. This deliberately does not pretend to call an LLM.
     * A model-backed planner can replace this service without changing the API contract.
     */
    public WorkflowDesignResponse design(WorkflowDesignRequest request) {
        String prompt = request.prompt().trim();
        String normalized = prompt.toLowerCase(Locale.ROOT);
        String name = prompt.length() > 64 ? prompt.substring(0, 61) + "..." : prompt;

        List<WorkflowDesignResponse.WorkflowStep> steps;
        if (containsAny(normalized, "email", "e-mail", "mail", "gmail", "courriel")) {
            steps = List.of(
                step(1, "Recevoir la demande", "Détecter l'arrivée d'un nouveau message correspondant au périmètre défini.", "TRIGGER", "Message entrant"),
                step(2, "Analyser le contenu", "Extraire l'expéditeur, l'objet, les informations utiles et l'intention.", "AI_AGENT", "Données structurées"),
                step(3, "Vérifier les informations", "Contrôler les champs obligatoires et signaler les éléments manquants.", "CONDITION", "Demande qualifiée ou à compléter"),
                step(4, "Demander une validation", "Présenter le résultat à une personne avant toute action externe.", "APPROVAL", "Décision humaine"),
                step(5, "Enregistrer et notifier", "Préparer l'enregistrement et notifier l'équipe après validation.", "ACTION", "Dossier mis à jour")
            );
        } else if (containsAny(normalized, "facture", "invoice", "paiement", "expense", "dépense")) {
            steps = List.of(
                step(1, "Recevoir le document", "Récupérer le document depuis la source configurée.", "TRIGGER", "Document reçu"),
                step(2, "Extraire les données", "Identifier le fournisseur, la date, le montant et les références.", "AI_AGENT", "Données de facture"),
                step(3, "Contrôler les règles", "Vérifier les champs requis et les seuils définis par l'entreprise.", "CONDITION", "Contrôle effectué"),
                step(4, "Faire valider", "Soumettre les éléments à un responsable habilité.", "APPROVAL", "Décision humaine"),
                step(5, "Archiver le résultat", "Préparer l'archivage et la notification après approbation.", "ACTION", "Document traité")
            );
        } else {
            steps = List.of(
                step(1, "Déclencher le processus", "Définir l'événement qui démarre le workflow (manuel, horaire ou événement externe).", "TRIGGER", "Événement détecté"),
                step(2, "Comprendre la demande", "Analyser les données disponibles et identifier les informations utiles.", "AI_AGENT", "Informations structurées"),
                step(3, "Appliquer les règles métier", "Vérifier les conditions et déterminer la prochaine action.", "CONDITION", "Résultat de vérification"),
                step(4, "Demander une validation", "Faire confirmer les actions sensibles par une personne autorisée.", "APPROVAL", "Décision humaine"),
                step(5, "Exécuter et notifier", "Préparer l'action finale et informer les personnes concernées.", "ACTION", "Processus terminé")
            );
        }

        return new WorkflowDesignResponse(
            UUID.randomUUID().toString(),
            name,
            "Proposition initiale construite à partir de votre description. Les connecteurs et règles exactes restent à configurer.",
            "DRAFT",
            true,
            steps,
            List.of(
                "Les sources de données et les outils externes ne sont pas encore connectés.",
                "Les règles métier précises devront être confirmées avant publication."
            ),
            List.of("Toute action externe ayant un impact métier doit être validée avant son exécution.")
        );
    }

    private WorkflowDesignResponse.WorkflowStep step(int position, String name, String description, String type, String output) {
        return new WorkflowDesignResponse.WorkflowStep(position, name, description, type, output);
    }

    private boolean containsAny(String text, String... values) {
        for (String value : values) {
            if (text.contains(value)) return true;
        }
        return false;
    }
}
