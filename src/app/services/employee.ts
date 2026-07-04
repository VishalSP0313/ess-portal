import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class EmployeeService {
  private baseUrl = 'http://localhost:3001';

  constructor(private http: HttpClient) {}

  getEmployee(): Observable<any> {
    return this.http.get(`${this.baseUrl}/employee`);
  }

  getLeaves(): Observable<any[]> {
    return this.http.get<any[]>(`${this.baseUrl}/leaves`);
  }

  getPayslips(): Observable<any[]> {
    return this.http.get<any[]>(`${this.baseUrl}/payslips`);
  }

  applyLeave(leaveData: any): Observable<any> {
    return this.http.post(`${this.baseUrl}/leaves`, leaveData);
  }

  deleteLeave(id: number): Observable<any> {
    return this.http.delete(`${this.baseUrl}/leaves/${id}`);
  }
}