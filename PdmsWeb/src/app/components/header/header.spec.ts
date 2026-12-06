import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Header } from './header';

describe('Header', () => {
  let fixture: ComponentFixture<Header>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Header],
    }).compileComponents();

    fixture = TestBed.createComponent(Header);
    fixture.componentRef.setInput('title', '專案控管儀表板');
    await fixture.whenStable();
  });

  it('should render title', () => {
    const title = fixture.nativeElement.querySelector('.page-title') as HTMLElement;
    expect(title.textContent).toContain('專案控管儀表板');
  });
});
