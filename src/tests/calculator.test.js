/**
 * Unit tests for scientific calculator (src/calculator.js)
 * Uses Jest as the testing framework.
 */

const {
  add,
  subtract,
  multiply,
  divide,
  modulo,
  power,
  squareRoot,
  sin,
  cos,
  tan,
  log,
  log10,
  abs,
  factorial,
} = require("../calculator");

// ─── Basic Arithmetic ────────────────────────────────────────────────────────

describe("add", () => {
  test("adds two positive numbers", () => {
    expect(add(3, 4)).toBe(7);
  });
  test("adds a positive and a negative number", () => {
    expect(add(10, -3)).toBe(7);
  });
  test("adds two negative numbers", () => {
    expect(add(-5, -7)).toBe(-12);
  });
  test("adds with zero", () => {
    expect(add(0, 5)).toBe(5);
    expect(add(5, 0)).toBe(5);
  });
  test("adds floating-point numbers", () => {
    expect(add(1.1, 2.2)).toBeCloseTo(3.3);
  });
});

describe("subtract", () => {
  test("subtracts two positive numbers", () => {
    expect(subtract(10, 4)).toBe(6);
  });
  test("subtracts resulting in a negative number", () => {
    expect(subtract(3, 7)).toBe(-4);
  });
  test("subtracts two negative numbers", () => {
    expect(subtract(-5, -3)).toBe(-2);
  });
  test("subtracts with zero", () => {
    expect(subtract(5, 0)).toBe(5);
    expect(subtract(0, 5)).toBe(-5);
  });
});

describe("multiply", () => {
  test("multiplies two positive numbers", () => {
    expect(multiply(3, 4)).toBe(12);
  });
  test("multiplies by zero", () => {
    expect(multiply(5, 0)).toBe(0);
    expect(multiply(0, 5)).toBe(0);
  });
  test("multiplies a positive and a negative number", () => {
    expect(multiply(3, -4)).toBe(-12);
  });
  test("multiplies two negative numbers", () => {
    expect(multiply(-3, -4)).toBe(12);
  });
  test("multiplies floating-point numbers", () => {
    expect(multiply(2.5, 4)).toBeCloseTo(10);
  });
});

describe("divide", () => {
  test("divides two positive numbers", () => {
    expect(divide(10, 2)).toBe(5);
  });
  test("divides with a floating-point result", () => {
    expect(divide(7, 2)).toBeCloseTo(3.5);
  });
  test("divides a negative number", () => {
    expect(divide(-10, 2)).toBe(-5);
  });
  test("throws an error when dividing by zero", () => {
    expect(() => divide(5, 0)).toThrow("Division by zero is not allowed");
  });
  test("divides zero by a number", () => {
    expect(divide(0, 5)).toBe(0);
  });
});

// ─── Extended Arithmetic ─────────────────────────────────────────────────────

describe("modulo", () => {
  test("returns the remainder of a positive division", () => {
    expect(modulo(10, 3)).toBe(1);
  });
  test("returns zero when evenly divisible", () => {
    expect(modulo(9, 3)).toBe(0);
  });
  test("works with negative dividend", () => {
    expect(modulo(-10, 3)).toBe(-1);
  });
  test("throws an error when divisor is zero", () => {
    expect(() => modulo(5, 0)).toThrow("Modulo by zero is not allowed");
  });
});

describe("power", () => {
  test("raises a number to a positive integer exponent", () => {
    expect(power(2, 10)).toBe(1024);
  });
  test("raises a number to the power of zero", () => {
    expect(power(5, 0)).toBe(1);
  });
  test("raises a number to the power of one", () => {
    expect(power(5, 1)).toBe(5);
  });
  test("raises a number to a negative exponent", () => {
    expect(power(2, -2)).toBeCloseTo(0.25);
  });
  test("raises a number to a fractional exponent (square root)", () => {
    expect(power(9, 0.5)).toBeCloseTo(3);
  });
});

describe("squareRoot", () => {
  test("returns the square root of a perfect square", () => {
    expect(squareRoot(9)).toBe(3);
    expect(squareRoot(16)).toBe(4);
  });
  test("returns the square root of zero", () => {
    expect(squareRoot(0)).toBe(0);
  });
  test("returns the square root of a non-perfect square", () => {
    expect(squareRoot(2)).toBeCloseTo(1.4142135);
  });
  test("throws an error for negative input", () => {
    expect(() => squareRoot(-1)).toThrow(
      "Square root of a negative number is not allowed"
    );
  });
});

// ─── Scientific Functions ─────────────────────────────────────────────────────

describe("sin", () => {
  test("sin of 0 degrees is 0", () => {
    expect(sin(0)).toBeCloseTo(0);
  });
  test("sin of 90 degrees is 1", () => {
    expect(sin(90)).toBeCloseTo(1);
  });
  test("sin of 180 degrees is 0", () => {
    expect(sin(180)).toBeCloseTo(0);
  });
  test("sin of 30 degrees is 0.5", () => {
    expect(sin(30)).toBeCloseTo(0.5);
  });
});

describe("cos", () => {
  test("cos of 0 degrees is 1", () => {
    expect(cos(0)).toBeCloseTo(1);
  });
  test("cos of 90 degrees is 0", () => {
    expect(cos(90)).toBeCloseTo(0);
  });
  test("cos of 180 degrees is -1", () => {
    expect(cos(180)).toBeCloseTo(-1);
  });
  test("cos of 60 degrees is 0.5", () => {
    expect(cos(60)).toBeCloseTo(0.5);
  });
});

describe("tan", () => {
  test("tan of 0 degrees is 0", () => {
    expect(tan(0)).toBeCloseTo(0);
  });
  test("tan of 45 degrees is 1", () => {
    expect(tan(45)).toBeCloseTo(1);
  });
  test("tan of 30 degrees is approximately 0.577", () => {
    expect(tan(30)).toBeCloseTo(0.5773502);
  });
});

describe("log", () => {
  test("natural log of 1 is 0", () => {
    expect(log(1)).toBeCloseTo(0);
  });
  test("natural log of e is 1", () => {
    expect(log(Math.E)).toBeCloseTo(1);
  });
  test("natural log of a positive number", () => {
    expect(log(10)).toBeCloseTo(2.302585);
  });
  test("throws an error for zero", () => {
    expect(() => log(0)).toThrow(
      "Logarithm is only defined for positive numbers"
    );
  });
  test("throws an error for negative numbers", () => {
    expect(() => log(-5)).toThrow(
      "Logarithm is only defined for positive numbers"
    );
  });
});

describe("log10", () => {
  test("log10 of 1 is 0", () => {
    expect(log10(1)).toBeCloseTo(0);
  });
  test("log10 of 10 is 1", () => {
    expect(log10(10)).toBeCloseTo(1);
  });
  test("log10 of 100 is 2", () => {
    expect(log10(100)).toBeCloseTo(2);
  });
  test("throws an error for zero", () => {
    expect(() => log10(0)).toThrow(
      "Logarithm is only defined for positive numbers"
    );
  });
  test("throws an error for negative numbers", () => {
    expect(() => log10(-1)).toThrow(
      "Logarithm is only defined for positive numbers"
    );
  });
});

describe("abs", () => {
  test("abs of a positive number is itself", () => {
    expect(abs(5)).toBe(5);
  });
  test("abs of a negative number is its positive counterpart", () => {
    expect(abs(-5)).toBe(5);
  });
  test("abs of zero is zero", () => {
    expect(abs(0)).toBe(0);
  });
});

describe("factorial", () => {
  test("factorial of 0 is 1", () => {
    expect(factorial(0)).toBe(1);
  });
  test("factorial of 1 is 1", () => {
    expect(factorial(1)).toBe(1);
  });
  test("factorial of 5 is 120", () => {
    expect(factorial(5)).toBe(120);
  });
  test("factorial of 10 is 3628800", () => {
    expect(factorial(10)).toBe(3628800);
  });
  test("throws an error for negative numbers", () => {
    expect(() => factorial(-1)).toThrow(
      "Factorial is only defined for non-negative integers"
    );
  });
  test("throws an error for non-integer input", () => {
    expect(() => factorial(2.5)).toThrow(
      "Factorial is only defined for non-negative integers"
    );
  });
});
