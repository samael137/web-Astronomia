import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Supernovas } from './supernovas';

describe('Supernovas', () => {
  let component: Supernovas;
  let fixture: ComponentFixture<Supernovas>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Supernovas]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Supernovas);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
