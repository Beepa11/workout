// ONE PIXEL SIZE FOR EVERYTHING
// The app is laid out on a tiny screen about 180 pixels wide, and the phone
// enlarges it by a whole number (6 times on most phones). So in style.css,
// 1px is exactly one art pixel. Only use whole numbers there.

// Works out how wide the tiny screen should be, in art pixels.
function artWidth(width, height, ratio) {
  // The phone rounds its screen size, so allow for being off by one.
  const scale = Math.max(1, Math.floor((Math.min(width, height) * ratio + ratio) / 180));
  const exact = (width * ratio) / scale;
  const whole = Math.round(exact);
  return Math.abs(exact - whole) * scale <= ratio ? whole : exact;
}

function setPixelSize() {
  document.querySelector('meta[name="viewport"]').content = `width=${artWidth(screen.width, screen.height, devicePixelRatio)}, viewport-fit=cover`;
  // Computers ignore the line above, so enlarge the page there instead.
  document.documentElement.style.zoom = matchMedia("(pointer: fine)").matches ? 2 : "";
}
setPixelSize();
addEventListener("orientationchange", setPixelSize);

// Centered text can land halfway between two pixels. Nudge it onto the grid.
const ruler = document.createElement("canvas").getContext("2d");
let snapWaiting = false;
function snapText() {
  if (snapWaiting) return;
  snapWaiting = true;
  requestAnimationFrame(() => {
    snapWaiting = false;
    const boxes = [...document.querySelectorAll("button, .button, nav a, .stepper label, .big b, .stepper input, .barline input, .month h2, .grid7 small, .grid7 span, .onside, .total")].filter((el) => el.offsetParent);
    boxes.forEach((el) => { el.style.textIndent = ""; });
    ruler.font = "10px Aseprite";
    const off = boxes.map((el) => {
      if (el.tagName === "INPUT") return (el.clientWidth - Math.round(ruler.measureText(el.value || el.placeholder).width)) % 2 !== 0;
      const words = document.createRange();
      words.selectNodeContents(el);
      const left = words.getBoundingClientRect().left;
      return Math.abs(left - Math.round(left)) > 0.2;
    });
    boxes.forEach((el, i) => { if (off[i]) el.style.textIndent = "1px"; });
  });
}
addEventListener("DOMContentLoaded", () => {
  new MutationObserver(snapText).observe(document.body, { childList: true, subtree: true });
  addEventListener("input", snapText);
  document.fonts.ready.then(snapText);
});
