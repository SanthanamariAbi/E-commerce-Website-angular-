import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MensSaloonComponent } from './mens-saloon.component';

describe('MensSaloonComponent', () => {
  let component: MensSaloonComponent;
  let fixture: ComponentFixture<MensSaloonComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MensSaloonComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(MensSaloonComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
