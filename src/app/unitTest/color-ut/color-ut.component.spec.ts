import { ComponentFixture, TestBed } from "@angular/core/testing";

import { ColorUtComponent } from "./color-ut.component";
import { DebugElement } from "@angular/core";
import {describe, test, expect} from 'vitest';
import { By } from "@angular/platform-browser";
import { AuthService } from "../authService/auth.service";

describe.only("ColorUtComponent", () => {
  let component: ColorUtComponent;
  let fixture: ComponentFixture<ColorUtComponent>;
  let debugElement: DebugElement;
  const mockAuthService = {
    isAuthentified: vi.fn()
  }
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ColorUtComponent],
      providers: [{
        provide: AuthService,
        useValue: mockAuthService
      }]
    }).compileComponents();

    // Encapsule le composant et son template
    fixture = TestBed.createComponent(ColorUtComponent);
    component = fixture.componentInstance;
    // C'est le représentant du template
    debugElement = fixture.debugElement;
    //mockAuthService.isAuthentified.mockReturnValue(true);
    //fixture.detectChanges();
  });

  test("should create", () => {
    expect(component).toBeTruthy();
  });

  test.only("Div should have red background", () => {
    fixture.detectChanges();
    const paragraphe = debugElement.query(By.css('[data-testid=para]'));
    // Assert sur la couleur
    expect(paragraphe.nativeElement.style.backgroundColor).toBe('red');
    //expect(1).toBe(1);
  });

  test.only("Div should have yellow background after click", () => {
    fixture.detectChanges();
    const paragraphe = debugElement.query(By.css('[data-testid=para]'));
    // Assert sur la couleur
    expect(paragraphe.nativeElement.style.backgroundColor).toBe('red');

    // on doit simuler un click
    paragraphe.triggerEventHandler('click');
    // Dire à Angular de faire un change Detection
    fixture.detectChanges();
    // Assert sur la couleur => Yellow
    expect(paragraphe.nativeElement.style.backgroundColor).toBe('yellow');
  });
  test.only("Vérifier qu'il y a le mot login quand on est loggedOut", () => {
    mockAuthService.isAuthentified.mockReturnValue(false);
        // 2. On déclenche la détection de changements pour qu'Angular rappelle la méthode
    fixture.detectChanges();

    // Maintenant ça fonctionne car Angular vient de l'appeler et a reçu "false" !
    expect(mockAuthService.isAuthentified).toHaveBeenCalled();
    expect(mockAuthService.isAuthentified).toHaveReturnedWith(false);

    const div = debugElement.query(By.css('[data-testid=divauth]'));
    // Assert sur la couleur
    expect(div.nativeElement.textContent).toContain('Login');
  });
  test.only("Vérifier qu'il y a le mot logout quand on est loggedIn", () => {
    //mockAuthService.isAuthentified.mockClear();
    mockAuthService.isAuthentified.mockReturnValue(true);
        // 2. On déclenche la détection de changements pour qu'Angular rappelle la méthode
    fixture.detectChanges();

    // Maintenant ça fonctionne car Angular vient de l'appeler et a reçu "false" !
    expect(mockAuthService.isAuthentified).toHaveBeenCalled();
    expect(mockAuthService.isAuthentified).toHaveReturnedWith(true);
    const div = debugElement.query(By.css('[data-testid=divauth]'));
    // Assert sur la couleur
    expect(div.nativeElement.textContent).toContain('Logout');
  });
});
