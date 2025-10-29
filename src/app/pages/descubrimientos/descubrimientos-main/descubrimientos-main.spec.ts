import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DescubrimientosMain } from './descubrimientos-main';

describe('DescubrimientosMain', () => {
  let component: DescubrimientosMain;
  let fixture: ComponentFixture<DescubrimientosMain>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DescubrimientosMain]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DescubrimientosMain);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
