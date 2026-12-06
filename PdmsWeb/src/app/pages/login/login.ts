import { Component, inject, signal } from '@angular/core';
import { LucideBox, LucideEye, LucideEyeOff, LucideLock, LucideUser } from '@lucide/angular';
import { AuthService } from '../../services/auth.service';

@Component({
  imports: [LucideBox, LucideEye, LucideEyeOff, LucideLock, LucideUser],
  selector: 'app-login',
  styleUrl: './login.css',
  templateUrl: './login.html',
})
export class Login {
  private readonly authService = inject(AuthService);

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

  protected onLogin(): void {
    this.authService.login();
  }
}