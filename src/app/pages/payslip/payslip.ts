import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { EmployeeService } from '../../services/employee';

@Component({
  selector: 'app-payslip',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatIconModule],
  templateUrl: './payslip.html',
  styleUrl: './payslip.scss'
})
export class Payslip implements OnInit {
  payslips: any[] = [];
  isLoading = true;

  constructor(
    private employeeService: EmployeeService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit() {
    this.employeeService.getPayslips().subscribe({
      next: (data) => {
        this.payslips = data;
        this.isLoading = false;
        this.cdr.detectChanges();
      }
    });
  }
}