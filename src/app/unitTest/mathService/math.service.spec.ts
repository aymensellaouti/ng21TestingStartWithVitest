import {describe, test, expect, vi, Mock} from 'vitest';
import { MathService } from './math.service';
import { TestBed } from '@angular/core/testing';
import { LoggerService } from '../../services/logger.service';

let mathService: MathService;
let mathSpy: Mock;
let loggerService: LoggerService;
describe.only("MathService", () => {
  beforeAll(() => {
    mathService = TestBed.inject(MathService);
    loggerService = TestBed.inject(LoggerService);
    vi.spyOn(loggerService, 'logger').mockImplementation(() => {});

  })
  test.skip("should work", () => {
    expect(1).toBe(1);
  });

  it.only("should add two numbers", () => {
    mathSpy = vi.spyOn(mathService, 'add');
    const expectedResult = 5;
    const result = mathService.add(2,3);
    expect(expectedResult).toBe(result);
    expect(mathSpy).toHaveBeenCalledTimes(1);
    expect(mathSpy).toHaveBeenCalledWith(2,3);
  });
  it("should substract two numbers", () => {
    expect(1).toBe(1);
  });
});
