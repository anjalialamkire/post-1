import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PostCard1Component } from './post-card1.component';

describe('PostCard1Component', () => {
  let component: PostCard1Component;
  let fixture: ComponentFixture<PostCard1Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PostCard1Component ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PostCard1Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
