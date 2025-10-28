import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Registerespe } from './registerespe';

describe('Registerespe', () => {
  let component: Registerespe;
  let fixture: ComponentFixture<Registerespe>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Registerespe]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Registerespe);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
