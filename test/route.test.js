const test = require("node:test");
const assert = require("node:assert/strict");
const { parsePath } = require("../public/route");

test("overlay paths decode and normalize player names containing spaces", () => {
  assert.deepEqual(parsePath("/Lyrion/JSPlayer%20for%20Windows"), [
    "Lyrion",
    "JSPlayer-for-Windows",
  ]);
});

test("overlay paths retain already normalized player keys", () => {
  assert.deepEqual(parsePath("/Lyrion/JSPlayer-for-Windows"), [
    "Lyrion",
    "JSPlayer-for-Windows",
  ]);
});

test("malformed percent encoding does not crash path parsing", () => {
  assert.deepEqual(parsePath("/Lyrion/JSPlayer%ZZ"), ["Lyrion", ""]);
});

test("overlay paths normalize the LyrionJS Chrome on Windows player URL", () => {
  assert.deepEqual(parsePath("/BigStorageParty/LyrionJS%20Chrome%20on%20Windows"), [
    "BigStorageParty",
    "LyrionJS-Chrome-on-Windows",
  ]);
});
