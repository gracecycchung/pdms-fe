import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UnderDev } from './under-dev';

describe('UnderDev', () => {
  let component: UnderDev;
  let fixture: ComponentFixture<UnderDev>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UnderDev],
    }).compileComponents();

    fixture = TestBed.createComponent(UnderDev);
    fixture.componentRef.setInput('pageTitle', '測試頁面');
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
