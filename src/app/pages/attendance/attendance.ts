import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatTableModule } from '@angular/material/table';

@Component({
  selector: 'app-attendance',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatIconModule, MatTableModule],
  templateUrl: './attendance.html',
  styleUrl: './attendance.scss'
})
export class Attendance implements OnInit {
  displayedColumns = ['date', 'day', 'checkIn', 'checkOut', 'status'];

  attendanceData = [
    { date: '2024-06-03', day: 'Monday', checkIn: '9:28 AM', checkOut: '6:35 PM', status: 'Present' },
    { date: '2024-06-04', day: 'Tuesday', checkIn: '9:45 AM', checkOut: '6:30 PM', status: 'Present' },
    { date: '2024-06-05', day: 'Wednesday', checkIn: '-', checkOut: '-', status: 'Absent' },
    { date: '2024-06-06', day: 'Thursday', checkIn: '9:30 AM', checkOut: '6:32 PM', status: 'Present' },
    { date: '2024-06-07', day: 'Friday', checkIn: '9:55 AM', checkOut: '6:30 PM', status: 'Late' },
    { date: '2024-06-10', day: 'Monday', checkIn: '9:29 AM', checkOut: '6:31 PM', status: 'Present' },
    { date: '2024-06-11', day: 'Tuesday', checkIn: '9:30 AM', checkOut: '6:30 PM', status: 'Present' },
  ];

  stats = { present: 0, absent: 0, late: 0 };

  ngOnInit() {
    this.stats.present = this.attendanceData.filter(a => a.status === 'Present').length;
    this.stats.absent = this.attendanceData.filter(a => a.status === 'Absent').length;
    this.stats.late = this.attendanceData.filter(a => a.status === 'Late').length;
  }
}