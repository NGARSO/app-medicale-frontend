import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface DashboardStats {
  totalPatients: number;
  totalMedecins: number;
  totalRdv: number;
  rdvEnAttente: number;
  rdvConfirme: number;
  rdvAnnule: number;
  rdvTermine: number;
  rdvAujourdhui: number;
  rdvAVenir: number;
}

@Injectable({ providedIn: 'root' })
export class DashboardService {
  constructor(private http: HttpClient) {}

  getStats(): Observable<DashboardStats> {
    return this.http.get<DashboardStats>('http://localhost:8000/api/stats');
  }
}
