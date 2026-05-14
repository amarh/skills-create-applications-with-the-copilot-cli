/**
 * Scientific Calculator
 *
 * Supported operations:
 *   Basic arithmetic:
 *     - add(a, b)        : addition
 *     - subtract(a, b)   : subtraction
 *     - multiply(a, b)   : multiplication
 *     - divide(a, b)     : division (throws on divide-by-zero)
 *
 *   Extended arithmetic:
 *     - modulo(a, b)     : remainder of a divided by b (throws on divide-by-zero)
 *     - power(base, exp) : base raised to the power of exp
 *     - squareRoot(n)    : square root of n (throws for negative numbers)
 *
 *   Scientific functions:
 *     - sin(deg)         : sine of an angle in degrees
 *     - cos(deg)         : cosine of an angle in degrees
 *     - tan(deg)         : tangent of an angle in degrees
 *     - log(n)           : natural logarithm of n (throws for non-positive numbers)
 *     - log10(n)         : base-10 logarithm of n (throws for non-positive numbers)
 *     - abs(n)           : absolute value of n
 *     - factorial(n)     : factorial of a non-negative integer
 */

// ─── Basic Arithmetic ────────────────────────────────────────────────────────

/**
 * Adds two numbers.
 * @param {number} a
 * @param {number} b
 * @returns {number}
 */
function add(a, b) {
  return a + b;
}

/**
 * Subtracts b from a.
 * @param {number} a
 * @param {number} b
 * @returns {number}
 */
function subtract(a, b) {
  return a - b;
}

/**
 * Multiplies two numbers.
 * @param {number} a
 * @param {number} b
 * @returns {number}
 */
function multiply(a, b) {
  return a * b;
}

/**
 * Divides a by b.
 * @param {number} a
 * @param {number} b
 * @returns {number}
 * @throws {Error} When b is zero.
 */
function divide(a, b) {
  if (b === 0) {
    throw new Error("Division by zero is not allowed");
  }
  return a / b;
}

// ─── Extended Arithmetic ─────────────────────────────────────────────────────

/**
 * Returns the remainder of a divided by b.
 * @param {number} a
 * @param {number} b
 * @returns {number}
 * @throws {Error} When b is zero.
 */
function modulo(a, b) {
  if (b === 0) {
    throw new Error("Modulo by zero is not allowed");
  }
  return a % b;
}

/**
 * Returns base raised to the power of exponent.
 * @param {number} base
 * @param {number} exponent
 * @returns {number}
 */
function power(base, exponent) {
  return Math.pow(base, exponent);
}

/**
 * Returns the square root of n.
 * @param {number} n
 * @returns {number}
 * @throws {Error} When n is negative.
 */
function squareRoot(n) {
  if (n < 0) {
    throw new Error("Square root of a negative number is not allowed");
  }
  return Math.sqrt(n);
}

// ─── Scientific Functions ─────────────────────────────────────────────────────

/**
 * Returns the sine of an angle given in degrees.
 * @param {number} degrees
 * @returns {number}
 */
function sin(degrees) {
  return Math.sin((degrees * Math.PI) / 180);
}

/**
 * Returns the cosine of an angle given in degrees.
 * @param {number} degrees
 * @returns {number}
 */
function cos(degrees) {
  return Math.cos((degrees * Math.PI) / 180);
}

/**
 * Returns the tangent of an angle given in degrees.
 * @param {number} degrees
 * @returns {number}
 */
function tan(degrees) {
  return Math.tan((degrees * Math.PI) / 180);
}

/**
 * Returns the natural logarithm (base e) of n.
 * @param {number} n
 * @returns {number}
 * @throws {Error} When n is not a positive number.
 */
function log(n) {
  if (n <= 0) {
    throw new Error("Logarithm is only defined for positive numbers");
  }
  return Math.log(n);
}

/**
 * Returns the base-10 logarithm of n.
 * @param {number} n
 * @returns {number}
 * @throws {Error} When n is not a positive number.
 */
function log10(n) {
  if (n <= 0) {
    throw new Error("Logarithm is only defined for positive numbers");
  }
  return Math.log10(n);
}

/**
 * Returns the absolute value of n.
 * @param {number} n
 * @returns {number}
 */
function abs(n) {
  return Math.abs(n);
}

/**
 * Returns the factorial of a non-negative integer n.
 * @param {number} n  Must be a non-negative integer.
 * @returns {number}
 * @throws {Error} When n is negative or not an integer.
 */
function factorial(n) {
  if (!Number.isInteger(n) || n < 0) {
    throw new Error("Factorial is only defined for non-negative integers");
  }
  if (n === 0 || n === 1) return 1;
  let result = 1;
  for (let i = 2; i <= n; i++) {
    result *= i;
  }
  return result;
}

// ─── Exports ──────────────────────────────────────────────────────────────────

module.exports = {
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
};

// ─── CLI Interface ────────────────────────────────────────────────────────────

if (require.main === module) {
  const readline = require("readline");
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  });

  console.log("Scientific Calculator");
  console.log("Available operations: add, subtract, multiply, divide, modulo, power, squareRoot, sin, cos, tan, log, log10, abs, factorial");
  console.log('Format: <operation> <a> [b]  |  Type "exit" to quit\n');

  rl.on("line", (line) => {
    const parts = line.trim().split(/\s+/);
    const op = parts[0];
    if (op === "exit") {
      rl.close();
      return;
    }
    try {
      const a = parseFloat(parts[1]);
      const b = parts[2] !== undefined ? parseFloat(parts[2]) : undefined;
      let result;
      switch (op) {
        case "add":        result = add(a, b); break;
        case "subtract":   result = subtract(a, b); break;
        case "multiply":   result = multiply(a, b); break;
        case "divide":     result = divide(a, b); break;
        case "modulo":     result = modulo(a, b); break;
        case "power":      result = power(a, b); break;
        case "squareRoot": result = squareRoot(a); break;
        case "sin":        result = sin(a); break;
        case "cos":        result = cos(a); break;
        case "tan":        result = tan(a); break;
        case "log":        result = log(a); break;
        case "log10":      result = log10(a); break;
        case "abs":        result = abs(a); break;
        case "factorial":  result = factorial(a); break;
        default:
          console.log(`Unknown operation: ${op}`);
          return;
      }
      console.log(`= ${result}`);
    } catch (err) {
      console.error(`Error: ${err.message}`);
    }
  });
}
