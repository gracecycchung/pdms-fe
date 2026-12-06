import { Component, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { LucideBox, LucideEye, LucideEyeOff, LucideLock, LucideUser } from '@lucide/angular';

@Component({
  imports: [LucideBox, LucideEye, LucideEyeOff, LucideLock, LucideUser],
  selector: 'app-login',
  styleUrl: './login.css',
  templateUrl: './login.html',
})
export class Login {
  private readonly router = inject(Router);

  protected readonly username = signal('');
  protected readonly password = signal('');
  protected readonly showPassword = signal(false);
  protected readonly rememberMe = signal(false);

  protected onUsernameInput(event: Event): void {
    this.username.set((event.target as HTMLInputElement).value);
  }

  protected onPasswordInput(event: Event): void {
    this.password.set((event.target as HTMLInputElement).value);
  }

  protected onRememberMeChange(event: Event): void {
    this.rememberMe.set((event.target as HTMLInputElement).checked);
  }

  protected togglePassword(): void {
    this.showPassword.update((visible) => !visible);
  }

  // 本階段不做驗證，待登入 API 完成後再於導頁前加入
  protected onLogin(): void {
    this.router.navigateByUrl('/dashboard');
  }
}