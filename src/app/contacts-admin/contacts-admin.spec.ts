import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ContactsAdmin } from './contacts-admin';

describe('ContactsAdmin', () => {
  let component: ContactsAdmin;
  let fixture: ComponentFixture<ContactsAdmin>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ContactsAdmin]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ContactsAdmin);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
