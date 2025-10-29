import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Singularidad } from './singularidad';

describe('Singularidad', () => {
  let component: Singularidad;
  let fixture: ComponentFixture<Singularidad>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Singularidad]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Singularidad);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
