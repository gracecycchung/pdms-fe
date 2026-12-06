import { Component, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, RouterOutlet } from '@angular/router';
import { filter } from 'rxjs';
import { Menu } from './components/menu/menu';

@Component({
  imports: [RouterOutlet, Menu],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  private readonly router = inject(Router);

  // 登入頁不顯示側邊選單
  protected readonly showMenu = signal(!this.isLoginUrl(this.router.url));

  constructor() {
    this.router.events
      .pipe(
        filter((event) => event instanceof NavigationEnd),
        takeUntilDestroyed()
      )
      .subscribe((event) => this.showMenu.set(!this.isLoginUrl(event.urlAfterRedirects)));
  }

  private isLoginUrl(url: string): boolean {
    return url.split(/[?#]/)[0] === '/login';
  }
}