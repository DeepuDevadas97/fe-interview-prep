import { it, expect } from "vitest";
import { empty, validate } from "./registration";
it("blocks incomplete steps and only applies the six digit rule to India", () => {
  expect(validate(empty, 0).email).toBeTruthy();
  expect(validate(empty, 2).skills).toBeTruthy();
  const address = { ...empty, country: "India", city: "Delhi", postal: "AB" };
  expect(validate(address, 1).postal).toBeTruthy();
  expect(validate({ ...address, postal: "110001" }, 1)).toEqual({});
  expect(validate({ ...address, country: "UK" }, 1)).toEqual({});
});
