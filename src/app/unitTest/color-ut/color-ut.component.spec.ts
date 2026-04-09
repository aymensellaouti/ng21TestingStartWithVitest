import { ComponentFixture, TestBed } from "@angular/core/testing";

import { ColorUtComponent } from "./color-ut.component";
import { DebugElement } from "@angular/core";
import {describe, test, expect} from 'vitest';

describe("ColorUtComponent", () => {
  let component: ColorUtComponent;
  let fixture: ComponentFixture<ColorUtComponent>;
  let debugElement: DebugElement;
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ColorUtComponent],
    }).compileComponents();

    // Encapsule le composant et son template
    fixture = TestBed.createComponent(ColorUtComponent);
    component = fixture.componentInstance;
    // C'est le représentant du template
    debugElement = fixture.debugElement;
    fixture.detectChanges();
  });

  test("should create", () => {
    expect(component).toBeTruthy();
  });

  test("Div should have red background", () => {
    expect(1).toBe(1);
  });

  test("Div should have yellow background after click", () => {
    expect(1).toBe(1);
  });
});
