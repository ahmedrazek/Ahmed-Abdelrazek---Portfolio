import { expect, test } from "vitest";
import { site } from "./site";

const all = JSON.stringify(site);

test("projects in agreed order", () => {
  expect(site.projects.map((p) => p.slug)).toEqual([
    "camino",
    "droobna",
    "saldwich",
    "tryautomatik",
    "adlyfy",
    "food-safety",
  ]);
});

test("food safety project stays anonymous", () => {
  const p = site.projects.find((p) => p.slug === "food-safety")!;
  expect(p.anonymous).toBe(true);
  expect(p.liveUrl).toBeUndefined();
  expect(p.name).toBe("Food safety compliance platform");
});

test("exactly one anonymous project; every live link is https", () => {
  for (const p of site.projects) {
    if (p.liveUrl) expect(p.liveUrl).toMatch(/^https:\/\//);
  }
  expect(site.projects.filter((p) => p.anonymous)).toHaveLength(1);
});

test("each project has 3-5 built points and a stack", () => {
  for (const p of site.projects) {
    expect(p.built.length).toBeGreaterThanOrEqual(3);
    expect(p.built.length).toBeLessThanOrEqual(5);
    expect(p.stack.length).toBeGreaterThan(0);
  }
});

test("proof strip", () => {
  expect(site.stats).toEqual([
    { value: "3 years", label: "shipping production systems" },
    { value: "6 products", label: "built" },
    {
      value: "5 payment gateways",
      label: "integrated: Tap, MyFatoorah, Tamara, Stripe, PayTabs",
    },
  ]);
});

test("no template leftovers or forbidden names", () => {
  for (const bad of [
    "Sarah Johnson",
    "Scalvio",
    "UpHold",
    "Lorem",
    "40%",
    "MEARN",
    "AngularJs",
  ]) {
    expect(all).not.toContain(bad);
  }
});

test("no vulnerability specifics in project copy", () => {
  const copy = JSON.stringify(site.projects).toLowerCase();
  for (const bad of ["secrets", "make it safe", "authorized socket", "out of the logs"]) {
    expect(copy).not.toContain(bad);
  }
});

test("skills updated", () => {
  for (const s of ["NestJS", "PostgreSQL", "Redis", "Claude API", "LangChain", "MCP"]) {
    expect(site.skills).toContain(s);
  }
  for (const s of ["C++", "AngularJS", "Figma"]) {
    expect(site.skills).not.toContain(s);
  }
});

test("experience order", () => {
  expect(site.experience.map((r) => r.company)).toEqual([
    "Sahl Solutions",
    "Camino",
    "Scalvo (Otomatika.ai)",
    "Red Software Development",
    "Upwork",
  ]);
});

test("contact", () => {
  expect(site.contact).toMatchObject({
    email: "ahmedrazek97@gmail.com",
    phone: "+20 100 503 8893",
    cvPath: "/ahmed-abdelrazek-cv.pdf",
  });
});

test("positioned as Forward Deployed Engineer", () => {
  expect(site.profile.title).toBe("Forward Deployed Engineer");
});

test("no client business volumes", () => {
  for (const bad of ["747K", "771K", "630K", "79 bookings", "115 visa", "100 rides"]) {
    expect(all).not.toContain(bad);
  }
});

test("dates match the CV", () => {
  const camino = [
    site.projects.find((p) => p.slug === "camino")!.period,
    site.experience.find((r) => r.company === "Camino")!.period,
  ];
  expect(camino).toEqual(["Mar 2026 – Nov 2026", "Mar 2026 – Nov 2026"]);
  expect(site.experience.find((r) => r.company === "Red Software Development")!.period).toBe(
    "Jun 2024 – May 2025"
  );
  expect(site.profile.about.join(" ")).not.toMatch(/I lead development at Camino/);
});

test("results only where the CV gives one", () => {
  expect(site.projects.filter((p) => p.result).map((p) => p.slug)).toEqual(["saldwich", "adlyfy"]);
});

test("CV skills added", () => {
  expect(site.skills).toContain("RAG");
  expect(site.skills).toContain("LLM evals");
});

test("client-facing work from the CV is shown", () => {
  for (const slug of ["camino", "tryautomatik", "adlyfy"]) {
    const p = site.projects.find((p) => p.slug === slug)!;
    expect(p.built.join(" ")).toMatch(/requirements|clients/);
  }
});

test("three case studies, in order, each with a headline", () => {
  const featured = site.projects
    .filter((p) => p.featured)
    .sort((a, b) => a.featured!.order - b.featured!.order);
  expect(featured.map((p) => p.slug)).toEqual(["saldwich", "camino", "droobna"]);
  for (const p of featured) expect(p.featured!.headline.length).toBeGreaterThan(10);
});

test("opening line leads with the result", () => {
  expect(site.profile.tagline).toContain("70%");
});

test("roles with CV results show one or two headlines", () => {
  for (const r of site.experience.filter((r) => r.company !== "Upwork")) {
    expect(r.headlines!.length).toBeGreaterThanOrEqual(1);
    expect(r.headlines!.length).toBeLessThanOrEqual(2);
  }
});
