import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatSelectModule } from '@angular/material/select';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatIconModule } from '@angular/material/icon';
import { EmployeeService } from '../../services/employee';

@Component({
  selector: 'app-leave',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatSelectModule,
    MatSnackBarModule,
    MatIconModule
  ],
  templateUrl: './leave.html',
  styleUrl: './leave.scss'
})
export class Leave implements OnInit {
  leaveForm: FormGroup;
  leaves: any[] = [];
  isSubmitting = false;

  leaveTypes = ['Sick Leave', 'Casual Leave', 'Annual Leave', 'Emergency Leave'];

  constructor(
    private fb: FormBuilder,
    private employeeService: EmployeeService,
    private snackBar: MatSnackBar,
    private cdr: ChangeDetectorRef
  ) {
    this.leaveForm = this.fb.group({
      type: ['', Validators.required],
      from: ['', Validators.required],
      to: ['', Validators.required],
      reason: ['', [Validators.required, Validators.minLength(10)]]
    });
  }

  ngOnInit() {
    this.loadLeaves();
  }

  loadLeaves() {
    this.employeeService.getLeaves().subscribe({
      next: (data) => {
        this.leaves = data;
        this.cdr.detectChanges();
      }
    });
  }

  onSubmit() {
    if (this.leaveForm.valid) {
      this.isSubmitting = true;
      const formValue = this.leaveForm.value;

      const leaveRequest = {
        type: formValue.type,
        from: formValue.from,
        to: formValue.to,
        days: 1,
        status: 'Pending',
        reason: formValue.reason
      };

      this.employeeService.applyLeave(leaveRequest).subscribe({
        next: () => {
          this.isSubmitting = false;
          this.snackBar.open('Leave request submitted successfully!', 'Close', {
            duration: 3000,
            panelClass: 'success-snackbar'
          });
          this.leaveForm.reset();
          this.loadLeaves();
          this.cdr.detectChanges();
        },
        error: () => {
          this.isSubmitting = false;
          this.snackBar.open('Failed to submit leave request.', 'Close', {
            duration: 3000
          });
        }
      });
    }
  }

  deleteLeave(id: number) {
    this.employeeService.deleteLeave(id).subscribe({
      next: () => {
        this.snackBar.open('Leave request cancelled!', 'Close', {
          duration: 3000
        });
        this.loadLeaves();
      }
    });
  }
}