import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DetailsLivres } from './details-livres';

describe('DetailsLivres', () => {
  let component: DetailsLivres;
  let fixture: ComponentFixture<DetailsLivres>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DetailsLivres]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DetailsLivres);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
