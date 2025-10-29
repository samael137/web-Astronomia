import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Jupiter } from './jupiter';

describe('Jupiter', () => {
  let component: Jupiter;
  let fixture: ComponentFixture<Jupiter>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Jupiter]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Jupiter);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
