import { Component, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, RouterLink, RouterLinkActive } from '@angular/router';
import {
  LucideBoxes,
  LucideChevronDown,
  LucideChevronRight,
  LucideChevronsLeft,
  LucideChevronsRight,
  LucideDynamicIcon,
  LucideLogOut
} from '@lucide/angular';
import { filter } from 'rxjs';
import { MENU_ITEMS } from '../../models/menu-item.model';
import { AuthService } from '../../services/auth.service';

type MenuLanguage = '繁中' | 'EN';

@Component({
  imports: [
    RouterLink,
    RouterLinkActive,
    LucideDynamicIcon,
    LucideBoxes,
    LucideChevronDown,
    LucideChevronRight,
    LucideChevronsLeft,
    LucideChevronsRight,
    LucideLogOut
  ],
  selector: 'app-menu',
  styleUrl: './menu.css',
  templateUrl: './menu.html',
})
export class Menu {
  private readonly router = inject(Router);
  private readonly authService = inject(AuthService);

  protected readonly menuItems = MENU_ITEMS;

  protected readonly collapsed = signal(false);
  protected readonly language = signal<MenuLanguage>('繁中');
  // 預設僅展開「基本資料設定」，其餘收合
  protected readonly expandedKeys = signal<Set<string>>(new Set<string>(['settings']));

  constructor() {
    this.expandCurrentRoute();
    this.router.events
      .pipe(
        filter((event) => event instanceof NavigationEnd),
        takeUntilDestroyed()
      )
      .subscribe(() => this.expandCurrentRoute());
  }

  protected toggleSidebar(): void {
    this.collapsed.update((value) => !value);
  }

  protected toggleMenu(key: string): void {
    // 收合狀態下點擊，須先展開側邊欄，並確保該項目為展開狀態
    if (this.collapsed()) {
      this.collapsed.set(false);
      this.expandedKeys.update((keys) => new Set(keys).add(key));
      return;
    }
    this.expandedKeys.update((keys) => {
      const next = new Set(keys);
      if (next.has(key)) {
        next.delete(key);
      } else {
        next.add(key);
      }
      return next;
    });
  }

  protected isExpanded(key: string): boolean {
    return this.expandedKeys().has(key);
  }

  protected setLanguage(language: MenuLanguage): void {
    this.language.set(language);
  }

  protected logout(): void {
    this.authService.logout();
  }

  // 自動展開目前網址所屬的父項目
  private expandCurrentRoute(): void {
    const path = this.router.url.split(/[?#]/)[0];
    const parent = this.menuItems.find((item) =>
      item.children?.some((child) => child.route === path)
    );
    if (parent && !this.expandedKeys().has(parent.key)) {
      this.expandedKeys.update((keys) => new Set(keys).add(parent.key));
    }
  }
}