import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { Observable } from 'rxjs';
import { tap } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private tokenKey = 'ess_token';

  constructor(private http: HttpClient, private router: Router) {}

  login(email: string, password: string): Observable<any> {
    // Using JSONPlaceholder as mock API for now
    // Replace this URL with your .NET API later
    return this.http.post('https://jsonplaceholder.typicode.com/posts', {
      email,
      password
    }).pipe(
      tap((response: any) => {
        // Mock token — real API will return actual JWT
        const mockToken = 'mock-jwt-token-' + email;
        localStorage.setItem(this.tokenKey, mockToken);
      })
    );
  }

  logout(): void {
    localStorage.removeItem(this.tokenKey);
    this.router.navigate(['/login']);
  }

  getToken(): string | null {
    return localStorage.getItem(this.tokenKey);
  }

  isLoggedIn(): boolean {
    return !!this.getToken();
  }
}