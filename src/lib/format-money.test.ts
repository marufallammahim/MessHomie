import { describe, expect, it } from "vitest";
import { formatPaisa } from "./format-money";

describe("formatPaisa", () => {
  it("formats whole and fractional taka exactly", () => {
    expect(formatPaisa(12345n)).toBe("BDT 123.45");
  });

  it("preserves a zero-padded paisa part", () => {
    expect(formatPaisa(100n)).toBe("BDT 1.00");
  });

  it("formats negative amounts without floating-point conversion", () => {
    expect(formatPaisa(-9n)).toBe("-BDT 0.09");
  });
});
