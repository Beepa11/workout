// THE LITTLE LIFTER
// Drawn with letters: each letter is one pixel, and COLORS says which color it is.
// The more sets you finish, the more plates go on the bar.

const COLORS = { o: "#000000", g: "#99e550", d: "#6abe30", w: "#ffffff", p: "#d77bba", s: "#cbdbfc" };
const LIFTER = [
  "..dd..........dd..",
  "..oo..........oo..",
  ".ogdo........odgo.",
  ".ogdo.oooooo.odgo.",
  ".oggoogggggdoogdo.",
  "..oggggwggggggdo..",
  "...ogggggggggdo...",
  "...oggEggggEgdo...",
  "...oggEggggEgdo...",
  "...ogpgMMMMgpdo...",
  "...ogggggggggdo...",
  "...oggggggggddo...",
  "....odddddddoo....",
  "....ooo....ooo....",
];
const PLATES = [["#ac3232", 10], ["#639bff", 10], ["#fbf236", 8], ["#6abe30", 6]]; // color and height

function lifterHtml(done, total) {
  const plates = total ? Math.floor((done / total) * PLATES.length) : 0;
  const happy = total > 0 && done === total;
  const W = 40, top = 5, left = 11;
  let out = "";
  const px = (x, y, w, h, color) => { out += `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${color}"/>`; };
  LIFTER.forEach((row, y) => [...row].forEach((letter, x) => {
    let color = COLORS[letter];
    if (letter === "E") color = COLORS.o;
    // A straight mouth while working, a big smile when the workout is finished.
    if (letter === "M") color = happy || x === 8 || x === 9 ? COLORS.o : COLORS.g;
    if (happy && y === 10 && (x === 8 || x === 9)) color = COLORS.o;
    if (color) px(left + x, top + y, 1, 1, color);
  }));
  // The bar, then plates from the inside out.
  px(1, 4, W - 2, 3, "#000000");
  px(2, 5, W - 4, 1, COLORS.s);
  for (let i = 0; i < plates; i++) {
    const [color, height] = PLATES[i];
    const y = 5.5 - height / 2;
    for (const x of [8 - i * 2, W - 10 + i * 2]) {
      px(x, y, 2, height, "#000000");
      px(x + (x < W / 2 ? 0 : 1), y + 1, 1, height - 2, color);
    }
  }
  return `<svg class="lifter ${happy ? "happy" : ""}" viewBox="0 0 ${W} 20" shape-rendering="crispEdges" role="img" aria-label="${done} of ${total} sets done">${out}</svg>`;
}
