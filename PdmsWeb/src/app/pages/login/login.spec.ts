import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';
import { Login } from './login';

describe('Login', () => {
  let component: Login;
  let fixture: ComponentFixture<Login>;
  let element: HTMLElement;
  let router: Router;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Login],
      providers: [provideRouter([])],
    }).compileComponents();

    router = TestBed.inject(Router);
    fixture = TestBed.createComponent(Login);
    component = fixture.componentInstance;
    element = fixture.nativeElement;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should not render a form or forgot password link', () => {
    expect(element.querySelector('form')).toBeNull();
    expect(element.textContent).not.toContain('Forgot password?');
  });

  it('should toggle password visibility and title', async () => {
    const input = element.querySelector<HTMLInputElement>('input[placeholder="Password"]')!;
    const toggle = element.querySelector<HTMLButtonElement>('.login-password-toggle')!;
    expect(input.type).toBe('password');
    expect(toggle.title).toBe('顯示密碼');

    toggle.click();
    await fixture.whenStable();
    expect(input.type).toBe('text');
    expect(toggle.title).toBe('隱藏密碼');

    toggle.click();
    await fixture.whenStable();
    expect(input.type).toBe('password');
    expect(toggle.title).toBe('顯示密碼');
  });

  it('should navigate to /settings/accounts on login click even when fields are empty', async () => {
    const navigateSpy = vi.spyOn(router, 'navigateByUrl').mockResolvedValue(true);
    element.querySelector<HTMLButtonElement>('.login-submit')!.click();
    expect(navigateSpy).toHaveBeenCalledWith('/settings/accounts');
  });

  it('should not navigate when pressing Enter in an input', () => {
    const navigateSpy = vi.spyOn(router, 'navigateByUrl').mockResolvedValue(true);
    const input = element.querySelector<HTMLInputElement>('input[placeholder="Username"]')!;
    input.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true }));
    expect(navigateSpy).not.toHaveBeenCalled();
  });
});