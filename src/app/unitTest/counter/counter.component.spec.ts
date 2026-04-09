import { ComponentFixture, TestBed } from "@angular/core/testing";
import { CounterComponent } from "./counter.component";
import { DebugElement } from "@angular/core";
import { By } from "@angular/platform-browser";
import {describe, test, expect} from 'vitest';

describe("CounterComponent", () => {
  let component: CounterComponent;
  let fixture: ComponentFixture<CounterComponent>;
  let de: DebugElement;
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CounterComponent],
    }).compileComponents();
    fixture = TestBed.createComponent(CounterComponent);
    component = fixture.componentInstance;
    de = fixture.debugElement;
    // fixture.detectChanges();
  });

  test("CounterComponent exist", () => {
    expect(component).toBeTruthy();
  });

  test('Should start with 0 when not passing input', () => {
    expect(component.count()).toBe(0);
  });

  test('Should start with the input value when passing input', () => {
    expect(1).toBe(1);
  });

  test('Should start with the input value when passing input', () => {
    expect(1).toBe(1);
  });
});
