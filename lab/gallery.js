(() => {
  const names = [
    "Boeing 737 MAX",
    "Boeing 747",
    "Boeing 757",
    "Boeing 777",
    "Boeing 787",
    "Boeing 727",
    "Boeing 717",
    "Airbus A320",
    "Airbus A330",
    "Airbus A340",
    "Airbus A350",
    "Airbus A380",
    "Airbus logo (control)",
  ];
  const el = (id) => document.getElementById(id);
  let current = 0;
  function show(step) {
    current = (current + step + detections.length) % detections.length;
    const { file, planes } = detections[current];
    el("sample").src = "img/" + file;
    el("sample").alt = names[current] + " library image";
    el("position").textContent = current + 1 + " / " + detections.length;
    el("caption").textContent = names[current];
    el("finding").textContent = planes.length
      ? "Airplane detection score · " +
        planes.map((box) => box[4].toFixed(3)).join(", ")
      : "No airplane detected above threshold.";
    el("frame")
      .querySelectorAll("span")
      .forEach((box) => box.remove());
    if (el("overlay").checked)
      for (const [x, y, w, h] of planes) {
        const box = document.createElement("span");
        Object.assign(box.style, {
          position: "absolute",
          left: x * 100 + "%",
          top: y * 100 + "%",
          width: w * 100 + "%",
          height: h * 100 + "%",
          border: "3px solid #6effaf",
          boxShadow: "0 0 0 1px #134627",
          pointerEvents: "none",
        });
        el("frame").append(box);
      }
  }
  el("previous").onclick = () => show(-1);
  el("next").onclick = () => show(1);
  el("overlay").onchange = () => show(0);
  show(0);
})();
