import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PostForm1Component } from './post-form1.component';

describe('PostForm1Component', () => {
  let component: PostForm1Component;
  let fixture: ComponentFixture<PostForm1Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PostForm1Component ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PostForm1Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
