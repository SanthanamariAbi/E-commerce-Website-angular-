import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UnisexParlourComponent } from './unisex-parlour.component';

describe('UnisexParlourComponent', () => {
  let component: UnisexParlourComponent;
  let fixture: ComponentFixture<UnisexParlourComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UnisexParlourComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(UnisexParlourComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
