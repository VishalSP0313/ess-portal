import { Component, ElementRef, ViewChild, AfterViewChecked, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';

interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
}

@Component({
  selector: 'app-chatbot',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    HttpClientModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
    MatProgressSpinnerModule
  ],
  templateUrl: './chatbot.html',
  styleUrl: './chatbot.scss'
})
export class Chatbot implements AfterViewChecked {
  @ViewChild('chatBody') chatBody!: ElementRef;

  userInput = '';
  isLoading = false;
  private apiUrl = 'http://localhost:5264/api/chatbot';

  messages: ChatMessage[] = [
    {
      role: 'assistant',
      content: 'Hi! I\'m your HR Policy Assistant powered by Claude AI. Ask me anything about leave policies, attendance rules, or company benefits.'
    }
  ];

  // Fallback mock responses when API is unavailable
  private policyAnswers: { keywords: string[], answer: string }[] = [
    { keywords: ['sick', 'sick leave'], answer: 'According to HR policy, you are entitled to 12 sick leaves per year.' },
    { keywords: ['casual', 'casual leave'], answer: 'You get 8 casual leaves per year as per company policy.' },
    { keywords: ['annual leave', 'vacation'], answer: 'Employees get 15 annual leaves per year, accrued monthly.' },
    { keywords: ['probation'], answer: 'New employees are on probation for 6 months from their joining date.' },
    { keywords: ['notice period', 'resign'], answer: 'A notice period of 2 months is required for resignation.' },
    { keywords: ['working hours', 'office hours', 'timing'], answer: 'Standard working hours are 9:30 AM to 6:30 PM, Monday to Friday.' },
    { keywords: ['remote', 'work from home', 'wfh'], answer: 'Employees can work remotely up to 2 days per week with manager approval.' },
    { keywords: ['maternity'], answer: 'Maternity leave is 26 weeks as per company policy.' },
    { keywords: ['paternity'], answer: 'Paternity leave is 2 weeks for new fathers.' }
  ];

  constructor(
    private http: HttpClient,
    private cdr: ChangeDetectorRef
  ) {}

  ngAfterViewChecked() {
    this.scrollToBottom();
  }

  scrollToBottom() {
    try {
      this.chatBody.nativeElement.scrollTop = this.chatBody.nativeElement.scrollHeight;
    } catch (err) {}
  }

  sendMessage() {
    if (!this.userInput.trim()) return;

    const question = this.userInput;
    this.messages.push({ role: 'user', content: question });
    this.userInput = '';
    this.isLoading = true;
    this.cdr.detectChanges();

    // Try real .NET API first
    this.http.post<any>(`${this.apiUrl}/ask`, { question }).subscribe({
      next: (response) => {
        this.messages.push({
          role: 'assistant',
          content: response.answer
        });
        this.isLoading = false;
        this.cdr.detectChanges();
      },
      error: () => {
        // Fallback to mock responses if API is unavailable
        const answer = this.findAnswer(question);
        this.messages.push({ role: 'assistant', content: answer });
        this.isLoading = false;
        this.cdr.detectChanges();
      }
    });
  }

  findAnswer(question: string): string {
    const lowerQuestion = question.toLowerCase();
    for (const item of this.policyAnswers) {
      if (item.keywords.some(keyword => lowerQuestion.includes(keyword))) {
        return item.answer;
      }
    }
    return "I don't have specific information about that in the current HR policy.";
  }

  onKeyPress(event: KeyboardEvent) {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      this.sendMessage();
    }
  }
}