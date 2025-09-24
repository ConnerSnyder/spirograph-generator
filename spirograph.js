const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

let width = canvas.width = window.innerWidth;
let height = canvas.height = window.innerHeight;

let R = 150;
let r = 60;
let d = 90;

const colors = ["#e63946", "#f1faee", "#a8dadc", "#457b9d", "#1d3557"];
let colorIndex = 0;

let theta = 0;
let drawing = [];

function updateValues() {
  R = parseFloat(document.getElementById("R").value);
  r = parseFloat(document.getElementById("r").value);
  d = parseFloat(document.getElementById("d").value);
}

function spiroX(t) {
  return (R - r) * Math.cos(t) + d * Math.cos((R - r) / r * t);
}

function spiroY(t) {
  return (R - r) * Math.sin(t) - d * Math.sin((R - r) / r * t);
}

function draw() {
  requestAnimationFrame(draw);

  updateValues();

  let x = spiroX(theta);
  let y = spiroY(theta);

  drawing.push({ x, y });

  if (drawing.length > 1) {
    ctx.beginPath();
    ctx.strokeStyle = colors[colorIndex % colors.length];
    ctx.moveTo(width / 2 + drawing[drawing.length - 2].x, height / 2 + drawing[drawing.length - 2].y);
    ctx.lineTo(width / 2 + x, height / 2 + y);
    ctx.stroke();
  }

  theta += 0.02;

  if (theta > Math.PI * 2 * r / gcd(R, r)) {
    // One full cycle
    colorIndex++;
    theta = 0;
    drawing = [];
    ctx.fillStyle = "rgba(0,0,0,0.05)";
    ctx.fillRect(0, 0, width, height);
  }
}

function reset() {
  ctx.clearRect(0, 0, width, height);
  drawing = [];
  theta = 0;
}

function gcd(a, b) {
  return b === 0 ? a : gcd(b, a % b);
}

window.addEventListener('resize', () => {
  width = canvas.width = window.innerWidth;
  height = canvas.height = window.innerHeight;
  reset();
});

draw();
