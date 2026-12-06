import { TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';
import { AuthService } from './auth.service';

describe('AuthService', () => {
  let service: AuthService;
  let router: Router;

  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [provideRouter([])] });
    service = TestBed.inject(AuthService);
    router = TestBed.inject(Router);
  });

  it('should navigate to /settings/accounts on login', () => {
    const navigateSpy = vi.spyOn(router, 'navigateByUrl').mockResolvedValue(true);
    service.login();
    expect(navigateSpy).toHaveBeenCalledWith('/settings/accounts');
  });

  it('should navigate to /login on logout', () => {
    const navigateSpy = vi.spyOn(router, 'navigateByUrl').mockResolvedValue(true);
    service.logout();
    expect(navigateSpy).toHaveBeenCalledWith('/login');
  });
});
