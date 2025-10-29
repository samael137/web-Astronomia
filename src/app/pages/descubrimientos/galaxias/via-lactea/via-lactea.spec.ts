import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ViaLactea } from './via-lactea';

describe('ViaLactea', () => {
  let component: ViaLactea;
  let fixture: ComponentFixture<ViaLactea>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ViaLactea]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ViaLactea);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
