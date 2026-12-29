// Segment fully opaque pixels from the two simulator marker colours.
// The detector receives image data only, never positions or model predictions.
function segment({ data, width, height }) {
  const boxes = [
    [width, height, -1, -1],
    [width, height, -1, -1],
  ];
  for (let i = 0; i < data.length; i += 4) {
    if (data[i + 3] < 245) continue;
    const r = data[i],
      g = data[i + 1],
      b = data[i + 2];
    const id =
      r < 125 && g > 210 && b > 240
        ? 0
        : r > 240 && g > 170 && g < 190 && b > 78 && b < 100
          ? 1
          : -1;
    if (id < 0) continue;
    const x = (i / 4) % width,
      y = Math.floor(i / 4 / width),
      box = boxes[id];
    box[0] = Math.min(box[0], x);
    box[1] = Math.min(box[1], y);
    box[2] = Math.max(box[2], x);
    box[3] = Math.max(box[3], y);
  }
  return boxes.map(([x, y, right, bottom]) =>
    right < x ? null : { x, y, w: right - x + 1, h: bottom - y + 1 },
  );
}
if (typeof module !== "undefined") module.exports = segment;
else {
  const panel = document.querySelector("#vision"),
    canvas = panel.querySelector("canvas");
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  const output = panel.querySelector("output");
  const source = document.querySelector("svg[aria-label]");
  let frame = 0;
  window.scanFrame = async () => {
    if (!panel.open) return;
    const ticket = ++frame;
    const svg = source.cloneNode(true);
    svg.setAttribute("width", 800);
    svg.setAttribute("height", 320);
    svg.querySelector("text").remove();
    svg.querySelector("circle").remove(); // Exclude the dashed annotation from the sensor frame.
    const image = new Image();
    image.src =
      "data:image/svg+xml;charset=utf-8," +
      encodeURIComponent(new XMLSerializer().serializeToString(svg));
    try {
      await image.decode();
      if (ticket !== frame) return;
      ctx.clearRect(0, 0, 800, 320);
      ctx.drawImage(image, 0, 0);
      const boxes = segment(ctx.getImageData(0, 0, 800, 320));
      const labels = boxes.map((box, i) => {
        const name = i ? "Vehicle" : "Aircraft";
        if (!box) return name + " outside frame or hidden";
        ctx.strokeStyle = "#a2ffc7";
        ctx.lineWidth = 2;
        ctx.strokeRect(box.x - 4, box.y - 4, box.w + 8, box.h + 8);
        return name + " · " + box.w + " × " + box.h + " px";
      });
      output.textContent = labels.join("   /   ");
    } catch {
      output.textContent = "Frame unavailable";
    }
  };
  panel.ontoggle = window.scanFrame;
}
