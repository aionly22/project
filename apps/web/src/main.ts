import { bootstrapApplication } from '@angular/platform-browser';
import { Component, OnInit, signal } from '@angular/core';
import { HttpClient, provideHttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';

interface WorkflowStep {
  position: number;
  name: string;
  description: string;
  type: string;
  output: string;
}
interface WorkflowSummary {
  id: string;
  name: string;
  summary: string;
  status: string;
  demo: boolean;
  stepCount: number;
  createdAt: string;
}
interface WorkflowDesign {
  id: string;
  name: string;
  summary: string;
  status: string;
  demo: boolean;
  steps: WorkflowStep[];
  assumptions: string[];
  approvalPoints: string[];
}

@Component({
  selector: 'nx-root',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="shell">
      <aside class="sidebar">
        <div class="brand"><span class="brand-mark">✦</span><span>AI Workspace</span></div>
        <div class="workspace-label">ESPACE DE TRAVAIL</div>
        <button class="nav active">▦ <span>Vue d’ensemble</span></button>
        <button class="nav">⌘ <span>Workflows</span></button>
        <button class="nav">✧ <span>Agents IA</span></button>
        <button class="nav">⇄ <span>Intégrations</span></button>
        <button class="nav">◷ <span>Historique</span></button>
        <div class="sidebar-bottom">
          <div class="avatar">NF</div>
          <div><strong>Mon espace</strong><small>Offre Découverte</small></div>
          <span class="dots">···</span>
        </div>
      </aside>

      <main class="main">
        <header class="topbar">
          <div class="crumb">Espace de travail <span>/</span> Vue d’ensemble</div>
          <div class="top-actions"><span class="status"><i></i> {{ apiStatus() }}</span><button class="help">?</button><div class="user">C</div></div>
        </header>

        <section class="content">
          <div class="welcome-row">
            <div><div class="eyebrow">VOTRE ESPACE IA</div><h1>Transformez vos processus en actions.</h1><p class="subtitle">Décrivez un besoin métier. L’espace IA structure le processus, ses étapes et ses validations.</p></div>
            <div class="date-pill">✦ Espace intelligent</div>
          </div>

          <section class="prompt-card">
            <div class="prompt-head"><span class="spark">✧</span><div><strong>Que souhaitez-vous automatiser ?</strong><small>Décrivez le résultat attendu avec vos propres mots.</small></div></div>
            <textarea [value]="prompt()" (input)="prompt.set($any($event.target).value)" placeholder="Ex. : Quand je reçois une demande commerciale par e-mail, extrais les informations, qualifie le besoin et ajoute-le à mon tableau de suivi…"></textarea>
            <div class="prompt-footer"><span>✧ Vous gardez le contrôle : les actions sensibles nécessitent une validation.</span><button class="primary" (click)="startDesign()" [disabled]="!prompt().trim() || designing()">{{ designing() ? 'Conception…' : 'Concevoir le workflow' }} <span>→</span></button></div>
            <p class="feedback error" *ngIf="error()">{{ error() }}</p>
          </section>

          <section class="design-result" *ngIf="workflow() as plan">
            <div class="result-header"><div><div class="eyebrow">PROPOSITION DE WORKFLOW</div><h2>{{ plan.name }}</h2><p>{{ plan.summary }}</p></div><span class="demo-label" *ngIf="plan.demo">MODE DÉMO</span></div>
            <div class="demo-notice" *ngIf="plan.demo">Cette proposition est générée par le planificateur de démonstration. Elle n’utilise pas encore de modèle IA et n’exécute aucune action externe.</div>
            <div class="workflow-steps">
              <article class="workflow-step" *ngFor="let step of plan.steps">
                <div class="step-index">{{ step.position }}</div>
                <div class="step-content"><div class="step-meta">{{ step.type }}</div><strong>{{ step.name }}</strong><p>{{ step.description }}</p><small>Sortie : {{ step.output }}</small></div>
              </article>
            </div>
            <div class="result-notes">
              <div><strong>Hypothèses à confirmer</strong><ul><li *ngFor="let item of plan.assumptions">{{ item }}</li></ul></div>
              <div><strong>Contrôle humain</strong><ul><li *ngFor="let item of plan.approvalPoints">{{ item }}</li></ul></div>
            </div>
          </section>

          <section class="saved-workflows" *ngIf="savedWorkflows().length > 0">
            <div class="section-heading"><div><h2>Workflows enregistrés</h2><p>Vos dernières conceptions sauvegardées dans PostgreSQL.</p></div><span class="saved-count">{{ savedWorkflows().length }} workflow(s)</span></div>
            <div class="saved-list">
              <button class="saved-workflow" *ngFor="let item of savedWorkflows()" (click)="openWorkflow(item.id)">
                <span class="saved-icon">⌘</span>
                <span class="saved-info"><strong>{{ item.name }}</strong><small>{{ item.stepCount }} étapes · {{ item.status }} · {{ item.demo ? 'Démo' : 'IA' }}</small></span>
                <span class="saved-arrow">→</span>
              </button>
            </div>
          </section>

          <div class="section-heading"><div><h2>Votre espace de pilotage</h2><p>Les indicateurs apparaîtront au fur et à mesure de vos premières automatisations.</p></div></div>
          <div class="stats">
            <article class="stat"><div class="stat-top"><span>Workflows actifs</span><span class="stat-icon violet">⌘</span></div><strong>0</strong><small>Aucun workflow publié</small></article>
            <article class="stat"><div class="stat-top"><span>Agents IA</span><span class="stat-icon blue">✧</span></div><strong>0</strong><small>Prêts à travailler</small></article>
            <article class="stat"><div class="stat-top"><span>Exécutions</span><span class="stat-icon green">↗</span></div><strong>0</strong><small>En attente du premier lancement</small></article>
            <article class="stat"><div class="stat-top"><span>Temps économisé</span><span class="stat-icon orange">◷</span></div><strong>—</strong><small>Calculé après les premières exécutions</small></article>
          </div>

          <section class="bottom-grid">
            <article class="panel getting-started"><div class="panel-title"><div><h3>Construire votre première automatisation</h3><p>De la description à l’exécution contrôlée.</p></div><span class="step-count">0 / 3</span></div>
              <div class="step"><span class="step-number">1</span><div><strong>Décrire le processus</strong><small>Expliquez le résultat métier attendu.</small></div></div>
              <div class="step"><span class="step-number">2</span><div><strong>Valider les étapes</strong><small>Vérifiez les agents, règles et autorisations.</small></div></div>
              <div class="step"><span class="step-number">3</span><div><strong>Tester avant publication</strong><small>Simulez avant toute action réelle.</small></div></div>
            </article>
            <article class="panel activity"><div class="panel-title"><div><h3>Activité récente</h3><p>Suivez les actions de votre espace.</p></div><span class="activity-icon">◷</span></div><div class="empty-state"><div class="empty-icon">⌁</div><strong>Pas encore d’activité</strong><span>Les exécutions apparaîtront ici.</span></div></article>
          </section>
          <footer>Prototype privé · Nom de marque provisoire <span>Conçu pour automatiser. Pensé pour garder le contrôle.</span></footer>
        </section>
      </main>
    </div>
  `
})
class AppComponent implements OnInit {
  prompt = signal('');
  workflow = signal<WorkflowDesign | null>(null);
  savedWorkflows = signal<WorkflowSummary[]>([]);
  error = signal('');
  designing = signal(false);
  apiStatus = signal('API en vérification');

  constructor(private http: HttpClient) {}
  ngOnInit() {
    this.loadWorkflows();
    this.http.get<{status: string}>('/api/health').subscribe({
      next: (res) => this.apiStatus.set(res.status === 'UP' ? 'API connectée' : 'API indisponible'),
      error: () => this.apiStatus.set('API non connectée')
    });
  }
  loadWorkflows() {
    this.http.get<WorkflowSummary[]>('/api/workflows').subscribe({
      next: (items) => { this.savedWorkflows.set(items); this.error.set(''); },
      error: () => {
        this.savedWorkflows.set([]);
        this.error.set('Impossible de charger les workflows. Vérifiez la connexion à l’API et à la base de données.');
      }
    });
  }
  openWorkflow(id: string) {
    this.http.get<WorkflowDesign>(`/api/workflows/${id}`).subscribe({
      next: (item) => this.workflow.set(item),
      error: () => this.error.set('Impossible de charger ce workflow.')
    });
  }
  startDesign() {
    const prompt = this.prompt().trim();
    if (!prompt || this.designing()) return;
    this.designing.set(true);
    this.error.set('');
    this.workflow.set(null);
    this.http.post<WorkflowDesign>('/api/workflows/design', { prompt }).subscribe({
      next: (result) => {
        this.workflow.set(result);
        this.loadWorkflows();
        this.designing.set(false);
      },
      error: (err) => {
        this.error.set(err?.error?.detail || err?.error?.message || 'Impossible de concevoir le workflow. Vérifiez que l’API est démarrée.');
        this.designing.set(false);
      }
    });
  }
}

bootstrapApplication(AppComponent, { providers: [provideHttpClient()] })
  .catch((err) => console.error(err));
