import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LivreItem } from './livre-item';

describe('LivreItem', () => {
  let component: LivreItem;
  let fixture: ComponentFixture<LivreItem>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LivreItem]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LivreItem);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
