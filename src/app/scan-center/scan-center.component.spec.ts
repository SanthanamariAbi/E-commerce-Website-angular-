import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ScanCenterComponent } from './scan-center.component';

describe('ScanCenterComponent', () => {
  let component: ScanCenterComponent;
  let fixture: ComponentFixture<ScanCenterComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ScanCenterComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(ScanCenterComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
