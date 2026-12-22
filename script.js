const shades = [['#6FA3D8', '#4A7FBD'], ['#8FD3E8', '#62B6CF'], ['#3D5A99', '#2C4478']];
let shade = 0;
let angle = 45;
const chair = document.querySelector('#chair');

function paint() {
  document.querySelectorAll('.wall-back').forEach(w => w.setAttribute('color', shades[shade][0]));
  document.querySelectorAll('.wall-side').forEach(w => w.setAttribute('color', shades[shade][1]));
}
function turn() {
  chair.setAttribute('rotation', { x: 0, y: angle, z: 0 });
}

document.querySelector('#color-btn').addEventListener('click', () => {
  shade = (shade + 1) % shades.length;
  paint();
});
document.querySelector('#rotate-btn').addEventListener('click', () => {
  angle = (angle + 45) % 360;
  turn();
});
document.querySelector('#reset-btn').addEventListener('click', () => {
  shade = 0;
  angle = 45;
  paint();
  turn();
});
