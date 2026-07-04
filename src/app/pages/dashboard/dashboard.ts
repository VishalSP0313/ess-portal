import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { EmployeeService } from '../../services/employee';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatIconModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss'
})
export class Dashboard implements OnInit {
  employee: any = null;
  leaves: any[] = [];
  isLoading = true;

  constructor(
    private employeeService: EmployeeService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit() {
    this.employeeService.getEmployee().subscribe({
      next: (data) => {
        this.employee = data;
        this.isLoading = false;
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error('Error fetching employee', err);
        this.isLoading = false;
        this.cdr.detectChanges();
      }
    });

    this.employeeService.getLeaves().subscribe({
      next: (data) => {
        this.leaves = data;
        this.cdr.detectChanges();
      }
    });
  }
}