import { Injectable, inject } from '@angular/core';
import { Router } from '@angular/router';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly router = inject(Router);

  // 本階段不做驗證，待登入 API 完成後再於導頁前加入
  login(): void {
    this.router.navigateByUrl('/settings/accounts');
  }

  logout(): void {
    this.router.navigateByUrl('/login');
  }
}
