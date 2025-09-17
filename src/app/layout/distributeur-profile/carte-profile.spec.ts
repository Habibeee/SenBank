import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CarteProfile } from './carte-profile';

describe('CarteProfile', () => {
  let component: CarteProfile;
  let fixture: ComponentFixture<CarteProfile>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CarteProfile]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CarteProfile);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
