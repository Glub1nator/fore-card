import assert from "node:assert/strict";
import test from "node:test";
import { mergeCourses } from "./seed.ts";

test("a local Pinehurst No. 5 does not replace the built-in tees", () => {
  const courses = mergeCourses([
    {
      name: "Pinhurst No. 5",
      holes: null,
      tees: [{ name: "White", slope: 130, rating: 71 }],
    },
  ]);
  const names = courses.map((course) => course.name);
  assert.equal(names.filter((name) => name.toLowerCase().includes("pinehurst no. 5")).length, 1);
  assert.equal(names.includes("Pinhurst No. 5"), false);
  const course = courses.find((item) => item.name === "Pinehurst No. 5");
  assert.deepEqual(
    course?.tees.map((tee) => tee.name),
    ["Gold", "Blue", "White", "Green", "Red"],
  );
});
