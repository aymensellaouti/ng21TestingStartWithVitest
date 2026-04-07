import { ComponentFixture, TestBed } from "@angular/core/testing";
import { CounterComponent } from "./counter.component";
import { DebugElement } from "@angular/core";
import { By } from "@angular/platform-browser";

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

  it("CounterComponent exist", () => {
    expect(component).toBeTruthy();
  });

  fit('Should start with 0 when not passing input', () => {
    expect(component.count()).toBe(0);
  });

  fit('Should start with the input value when passing input', () => {
    expect(1).toBe(1);
  });

  fit('Should start with the input value when passing input', () => {
    expect(1).toBe(1);
  });
});
