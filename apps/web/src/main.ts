import { bootstrapApplication } from '@angular/platform-browser';
import { Component, OnInit, signal } from '@angular/core';
import { HttpClient, provideHttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'nx-root',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="shell">
      <aside class="sidebar">
        <div class="brand"><span class="brand-mark">N</span><span>NexaFlow</span></div>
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
            <div><div class="eyebrow">VOTRE ESPACE IA</div><h1>Transformez vos processus en actions.</h1><p class="subtitle">Décrivez un besoin métier. NexaFlow conçoit le workflow, configure les agents et vous laisse garder le contrôle.</p></div>
            <div class="date-pill">✦  Workspace intelligent</div>
          </div>

          <section class="prompt-card">
            <div class="prompt-head"><span class="spark">✧</span><div><strong>Que souhaitez-vous automatiser ?</strong><small>Parlez simplement de votre objectif, NexaFlow structure le processus.</small></div></div>
            <textarea [value]="prompt()" (input)="prompt.set($any($event.target).value)" placeholder="Ex. : Quand je reçois une demande commerciale par e-mail, extrais les informations, qualifie le besoin et ajoute-le à mon tableau de suivi…"></textarea>
            <div class="prompt-footer"><span>✧ L’IA proposera un workflow que vous pourrez modifier.</span><button class="primary" (click)="startDesign()" [disabled]="!prompt().trim()">Concevoir le workflow <span>→</span></button></div>
            <p class="feedback" *ngIf="feedback()">{{ feedback() }}</p>
          </section>

          <div class="section-heading"><div><h2>Votre espace de pilotage</h2><p>Les indicateurs apparaîtront au fur et à mesure de vos premières automatisations.</p></div><button class="secondary" (click)="showComingSoon()">＋ Nouveau workflow</button></div>

          <div class="stats">
            <article class="stat"><div class="stat-top"><span>Workflows actifs</span><span class="stat-icon violet">⌘</span></div><strong>0</strong><small>Aucun workflow publié</small></article>
            <article class="stat"><div class="stat-top"><span>Agents IA</span><span class="stat-icon blue">✧</span></div><strong>0</strong><small>Prêts à travailler</small></article>
            <article class="stat"><div class="stat-top"><span>Exécutions</span><span class="stat-icon green">↗</span></div><strong>0</strong><small>En attente de votre premier lancement</small></article>
            <article class="stat"><div class="stat-top"><span>Temps économisé</span><span class="stat-icon orange">◷</span></div><strong>—</strong><small>Calculé après les premières exécutions</small></article>
          </div>

          <section class="bottom-grid">
            <article class="panel getting-started"><div class="panel-title"><div><h3>Commencer avec NexaFlow</h3><p>Votre première automatisation en quelques étapes.</p></div><span class="step-count">0 / 3</span></div>
              <div class="step"><span class="step-number">1</span><div><strong>Décrivez un processus métier</strong><small>Expliquez le résultat attendu dans le champ de conception.</small></div><span class="step-arrow">→</span></div>
              <div class="step"><span class="step-number">2</span><div><strong>Validez le workflow proposé</strong><small>Examinez les agents, les étapes et les autorisations.</small></div><span class="step-arrow">→</span></div>
              <div class="step"><span class="step-number">3</span><div><strong>Testez avant de publier</strong><small>Simulez les actions avant toute exécution réelle.</small></div><span class="step-arrow">→</span></div>
            </article>
            <article class="panel activity"><div class="panel-title"><div><h3>Activité récente</h3><p>Suivez les actions de votre espace.</p></div><span class="activity-icon">◷</span></div><div class="empty-state"><div class="empty-icon">⌁</div><strong>Pas encore d’activité</strong><span>Vos workflows et leurs exécutions apparaîtront ici.</span></div></article>
          </section>
          <footer>© 2026 NexaFlow <span>Conçu pour automatiser. Pensé pour garder le contrôle.</span></footer>
        </section>
      </main>
    </div>
  `
})
class AppComponent implements OnInit {
  prompt = signal('');
  feedback = signal('');
  apiStatus = signal('API en vérification');

  constructor(private http: HttpClient) {}
  ngOnInit() {
    this.http.get<{status: string}>('/api/health').subscribe({
      next: (res) => this.apiStatus.set(res.status === 'UP' ? 'API connectée' : 'API indisponible'),
      error: () => this.apiStatus.set('API non connectée')
    });
  }
  startDesign() {
    this.feedback.set('Votre demande est prête. Le moteur de conception IA sera connecté dans la prochaine étape.');
  }
  showComingSoon() {
    this.feedback.set('La création guidée de workflow arrive dans la prochaine étape du MVP.');
  }
}

bootstrapApplication(AppComponent, { providers: [provideHttpClient()] })
  .catch((err) => console.error(err));
