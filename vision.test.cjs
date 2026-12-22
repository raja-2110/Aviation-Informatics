const assert = require("node:assert/strict");
const segment = require("./vision.js");
const data = new Uint8ClampedArray(4 * 20);
const pixels = { data, width: 5, height: 4 };
assert.deepEqual(segment(pixels), [null, null]);
data.set([112, 228, 255, 255], 4);
data.set([112, 228, 255, 255], 52);
data.set([255, 183, 88, 255], 76);
data.set([255, 192, 82, 255], 0);
assert.deepEqual(segment(pixels), [
  { x: 1, y: 0, w: 3, h: 3 },
  { x: 4, y: 3, w: 1, h: 1 },
]);
