import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Actualizarespe } from './actualizarespe';

describe('Actualizarespe', () => {
  let component: Actualizarespe;
  let fixture: ComponentFixture<Actualizarespe>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Actualizarespe]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Actualizarespe);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
