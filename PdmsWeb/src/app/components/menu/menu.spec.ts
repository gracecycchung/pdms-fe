import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';
import { MENU_ITEMS } from '../../models/menu-item.model';
import { Menu } from './menu';

describe('Menu', () => {
  let component: Menu;
  let fixture: ComponentFixture<Menu>;
  let element: HTMLElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Menu],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(Menu);
    component = fixture.componentInstance;
    element = fixture.nativeElement as HTMLElement;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should render all menu items', () => {
    const items = element.querySelectorAll('.menu-nav .menu-list > li');
    expect(items.length).toBe(MENU_ITEMS.length);
    for (const item of MENU_ITEMS) {
      expect(element.textContent).toContain(item.label);
    }
  });

  it('should expand only settings by default', () => {
    const expanded = Array.from(element.querySelectorAll('.menu-link-parent')).filter((button) =>
      button.parentElement!.querySelector('.menu-sublist')
    );
    expect(expanded.length).toBe(1);
    expect(expanded[0].textContent).toContain('基本資料設定');
  });

  it('should collapse and expand submenu', async () => {
    const settings = MENU_ITEMS.find((item) => item.key === 'settings')!;
    const parent = Array.from(
      element.querySelectorAll<HTMLButtonElement>('.menu-link-parent')
    ).find((button) => button.textContent!.includes(settings.label))!;
    const children = settings.children!;
    expect(
      parent.parentElement!.querySelectorAll('.menu-sublist .menu-sublink').length
    ).toBe(children.length);

    parent.click();
    await fixture.whenStable();
    expect(parent.parentElement!.querySelector('.menu-sublist')).toBeNull();

    parent.click();
    await fixture.whenStable();
    expect(parent.parentElement!.querySelector('.menu-sublist')).not.toBeNull();
  });

  it('should toggle sidebar collapsed state', async () => {
    const sidebar = element.querySelector('.menu-sidebar') as HTMLElement;
    const toggle = element.querySelector('.menu-collapse-toggle') as HTMLButtonElement;
    expect(sidebar.classList).not.toContain('menu-sidebar-collapsed');

    toggle.click();
    await fixture.whenStable();
    expect(sidebar.classList).toContain('menu-sidebar-collapsed');
    expect(element.querySelector('.menu-label')).toBeNull();

    toggle.click();
    await fixture.whenStable();
    expect(sidebar.classList).not.toContain('menu-sidebar-collapsed');
  });

  it('should expand sidebar before expanding item when collapsed', async () => {
    (element.querySelector('.menu-collapse-toggle') as HTMLButtonElement).click();
    await fixture.whenStable();

    (element.querySelector('.menu-link-parent') as HTMLButtonElement).click();
    await fixture.whenStable();
    expect(element.querySelector('.menu-sidebar-collapsed')).toBeNull();
    expect(element.querySelector('.menu-sublist')).not.toBeNull();
  });

  it('should navigate to /login on logout', async () => {
    const navigateSpy = vi.spyOn(TestBed.inject(Router), 'navigateByUrl').mockResolvedValue(true);
    element.querySelector<HTMLButtonElement>('.menu-logout-button')!.click();
    expect(navigateSpy).toHaveBeenCalledWith('/login');
  });

  it('should switch language', async () => {
    const buttons = element.querySelectorAll<HTMLButtonElement>('.menu-language-button');
    expect(buttons[0].classList).toContain('menu-language-button-active');

    buttons[1].click();
    await fixture.whenStable();
    expect(buttons[1].classList).toContain('menu-language-button-active');
    expect(buttons[0].classList).not.toContain('menu-language-button-active');
  });
});