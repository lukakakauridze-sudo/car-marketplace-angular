import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ContactSeller } from './contact-seller';

describe('ContactSeller', () => {
  let component: ContactSeller;
  let fixture: ComponentFixture<ContactSeller>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ContactSeller],
    }).compileComponents();

    fixture = TestBed.createComponent(ContactSeller);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
