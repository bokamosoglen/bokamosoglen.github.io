import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';
import { API_BASE } from './content.service';

const TOKEN_KEY = 'glen_tech_token';
const ROLE_KEY = 'glen_tech_role';

export type UserRole = 'ADMIN' | 'EDITOR' | 'VIEWER';

interface LoginResponse {
  token: string;
  role: UserRole;
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  readonly isAuthenticated = signal(this.hasToken());
  readonly role = signal<UserRole | null>(this.getRole());

  constructor(private http: HttpClient) {}

  private hasToken(): boolean {
    return !!localStorage.getItem(TOKEN_KEY);
  }

  private getRole(): UserRole | null {
    const role = localStorage.getItem(ROLE_KEY);
    return role === 'ADMIN' || role === 'EDITOR' || role === 'VIEWER' ? role : null;
  }

  async login(username: string, password: string): Promise<void> {
    const res = await firstValueFrom(
      this.http.post<LoginResponse>(`${API_BASE}/auth/login`, { username, password }),
    );
    localStorage.setItem(TOKEN_KEY, res.token);
    localStorage.setItem(ROLE_KEY, res.role);
    this.isAuthenticated.set(true);
    this.role.set(res.role);
  }

  logout(): void {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(ROLE_KEY);
    this.isAuthenticated.set(false);
    this.role.set(null);
  }

  getToken(): string | null {
    return localStorage.getItem(TOKEN_KEY);
  }

  hasRole(...roles: UserRole[]): boolean {
    const current = this.role();
    return current !== null && roles.includes(current);
  }
}
