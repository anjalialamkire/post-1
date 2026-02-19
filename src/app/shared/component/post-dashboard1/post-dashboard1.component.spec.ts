import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PostDashboard1Component } from './post-dashboard1.component';

describe('PostDashboard1Component', () => {
  let component: PostDashboard1Component;
  let fixture: ComponentFixture<PostDashboard1Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PostDashboard1Component ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PostDashboard1Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
