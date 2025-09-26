import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Detallesdepersonajes } from './detallesdepersonajes';

describe('Detallesdepersonajes', () => {
  let component: Detallesdepersonajes;
  let fixture: ComponentFixture<Detallesdepersonajes>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Detallesdepersonajes]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Detallesdepersonajes);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
