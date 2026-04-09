import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { DashboardService, DashboardStats } from '../../core/services/dashboard.service';
import { LoadingService } from '../../core/services/loading.service';
import { BaseChartDirective } from 'ng2-charts';
import { ChartConfiguration, ChartData, ChartType } from 'chart.js';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink, BaseChartDirective],
  template: `
    <div class="topbar">
      <div style="display:flex;justify-content:space-between;align-items:center;width:100%">
        <div>
          <div class="topbar-title"><i class="bi bi-speedometer2"></i> Tableau de bord</div>
          <div class="topbar-date">{{ today }}</div>
        </div>
        <div>
           <button (click)="exportAll()" class="btn btn-secondary btn-sm" [disabled]="loading">
            <i class="bi bi-file-earmark-excel"></i> Exporter Global
          </button>
        </div>
      </div>
    </div>

    <div class="page-content" [class.content-loading]="loading">
      <!-- Stats Cards -->
      <div class="stats-grid" *ngIf="stats">
        <div class="stat-card blue">
          <div class="stat-label">Total Patients</div>
          <div class="stat-value">{{ stats.totalPatients }}</div>
          <div class="stat-icon"><i class="bi bi-people"></i></div>
        </div>
        <div class="stat-card green">
          <div class="stat-label">Total Médecins</div>
          <div class="stat-value">{{ stats.totalMedecins }}</div>
          <div class="stat-icon"><i class="bi bi-person-badge"></i></div>
        </div>
        <div class="stat-card purple">
          <div class="stat-label">RDV Aujourd'hui</div>
          <div class="stat-value">{{ stats.rdvAujourdhui }}</div>
          <div class="stat-icon"><i class="bi bi-calendar-check"></i></div>
        </div>
        <div class="stat-card amber">
          <div class="stat-label">RDV En attente</div>
          <div class="stat-value">{{ stats.rdvEnAttente }}</div>
          <div class="stat-icon"><i class="bi bi-hourglass-split"></i></div>
        </div>
      </div>

      <!-- Charts -->
      <div style="display:grid;grid-template-columns:1.5fr 1fr;gap:20px" *ngIf="stats">
        <div class="card">
          <div class="card-body">
            <h3 style="font-size:1rem;font-weight:700;margin-bottom:20px">
              <i class="bi bi-graph-up text-primary"></i> Tendances RDV
            </h3>
            <div style="height:300px">
              <canvas baseChart
                [data]="barChartData"
                [options]="barChartOptions"
                [type]="barChartType">
              </canvas>
            </div>
          </div>
        </div>
        <div class="card">
          <div class="card-body">
            <h3 style="font-size:1rem;font-weight:700;margin-bottom:20px">
              <i class="bi bi-pie-chart text-success"></i> Statuts RDV
            </h3>
            <div style="height:250px">
              <canvas baseChart
                [data]="pieChartData"
                [options]="pieChartOptions"
                [type]="pieChartType">
              </canvas>
            </div>
          </div>
        </div>
      </div>

      <!-- Actions & Summary -->
      <div style="display:grid;grid-template-columns:1fr 1.5fr;gap:20px;margin-top:20px" *ngIf="stats">
        <div class="card">
          <h3 style="font-size:1rem;font-weight:700;margin-bottom:20px">
            <i class="bi bi-lightning-charge"></i> Actions
          </h3>
          <div style="display:flex;flex-direction:column;gap:10px">
            <a routerLink="/patients/new" class="btn btn-primary">Nouveau patient</a>
            <a routerLink="/medecins/new" class="btn btn-success">Nouveau médecin</a>
            <a routerLink="/rendez-vous/new" class="btn btn-warning">Nouveau RDV</a>
            <a routerLink="/patients" class="btn btn-secondary">Patients</a>
          </div>
        </div>
        <div class="card">
          <h3 style="font-size:1rem;font-weight:700;margin-bottom:16px">
            <i class="bi bi-activity"></i> Global
          </h3>
          <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:16px;text-align:center">
            <div style="background:#f0f4ff;border-radius:12px;padding:20px">
              <div style="font-size:2rem;font-weight:800;color:#1e40af">{{ stats.totalPatients }}</div>
              <div style="font-size:.8rem;color:#64748b">Patients</div>
            </div>
            <div style="background:#f0fdf4;border-radius:12px;padding:20px">
              <div style="font-size:2rem;font-weight:800;color:#15803d">{{ stats.totalMedecins }}</div>
              <div style="font-size:.8rem;color:#64748b">Médecins</div>
            </div>
            <div style="background:#fdf4ff;border-radius:12px;padding:20px">
              <div style="font-size:2rem;font-weight:800;color:#7c3aed">{{ stats.totalRdv }}</div>
              <div style="font-size:.8rem;color:#64748b">RDV</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `
})
export class DashboardComponent implements OnInit {
  stats: DashboardStats | null = null;
  loading = true;
  today = new Date().toLocaleDateString('fr-FR');
  private dashboardService = inject(DashboardService);
  private loadingService = inject(LoadingService);

  public barChartOptions: ChartConfiguration['options'] = {
    responsive: true,
    plugins: { legend: { display: false } }
  };
  public barChartType: ChartType = 'bar';
  public barChartData: ChartData<'bar'> = {
    labels: ['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim'],
    datasets: [{ data: [12, 19, 3, 5, 2, 3, 7], label: 'RDV', backgroundColor: '#3b82f6' }]
  };

  public pieChartOptions: ChartConfiguration['options'] = {
    responsive: true,
    plugins: { legend: { position: 'right' } }
  };
  public pieChartType: ChartType = 'pie';
  public pieChartData: ChartData<'pie'> = {
    labels: ['Attente', 'Confirmé', 'Annulé', 'Terminé'],
    datasets: [{ data: [0, 0, 0, 0], backgroundColor: ['#f59e0b', '#10b981', '#ef4444', '#6b7280'] }]
  };

  get rdvStatusData() {
    if (!this.stats) return [];
    return [
      { label: 'Attente', value: this.stats.rdvEnAttente },
      { label: 'Confirmé', value: this.stats.rdvConfirme },
      { label: 'Annulé', value: this.stats.rdvAnnule },
      { label: 'Terminé', value: this.stats.rdvTermine }
    ];
  }

  ngOnInit(): void {
    this.loadingService.wrap(this.dashboardService.getStats()).subscribe({
      next: (data) => {
        this.stats = data;
        this.loading = false;
        this.updateCharts();
      },
      error: () => this.loading = false
    });
  }

  updateCharts() {
    if (!this.stats) return;
    this.pieChartData.datasets[0].data = [
      this.stats.rdvEnAttente,
      this.stats.rdvConfirme,
      this.stats.rdvAnnule,
      this.stats.rdvTermine
    ];
  }

  exportAll() {
    window.open('http://localhost:8000/api/export/rendez-vous', '_blank');
  }
}

