// Browser only: paste this in the DevTools console of any page.
let frames = 0;
function draw(time) {
  frames++;
  if (frames < 60) requestAnimationFrame(draw);
  else console.log(`60 frames, last one at ${Math.round(time)} ms`);
}
requestAnimationFrame(draw);
