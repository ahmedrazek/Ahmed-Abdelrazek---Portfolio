import { expect, test } from "vitest";
import { themeScript } from "./theme";

const run = (stored: string | null, prefersLight: boolean, broken = false) => {
  const classes = new Set(["dark"]);
  const document = {
    documentElement: {
      classList: {
        toggle: (c: string, on: boolean) => void (on ? classes.add(c) : classes.delete(c)),
      },
    },
  };
  const localStorage = {
    getItem: () => {
      if (broken) throw new Error("blocked");
      return stored;
    },
  };
  const matchMedia = () => ({ matches: prefersLight });
  new Function("document", "localStorage", "matchMedia", themeScript)(document, localStorage, matchMedia);
  return classes.has("dark") ? "dark" : "light";
};

test("first visit follows the device", () => {
  expect(run(null, true)).toBe("light");
  expect(run(null, false)).toBe("dark");
});
test("a saved choice wins", () => {
  expect(run("dark", true)).toBe("dark");
  expect(run("light", false)).toBe("light");
});
test("blocked storage still follows the device", () => {
  expect(run(null, true, true)).toBe("light");
});
