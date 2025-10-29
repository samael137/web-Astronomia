import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AgujerosNegros } from './agujeros-negros';

describe('AgujerosNegros', () => {
  let component: AgujerosNegros;
  let fixture: ComponentFixture<AgujerosNegros>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AgujerosNegros]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AgujerosNegros);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
