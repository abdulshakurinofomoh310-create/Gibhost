const canvas = document.getElementById('demoCanvas');
const ctx = canvas.getContext('2d');
canvas.width = 800;
canvas.height = 400;

let player = { x: 50, y: 350, width: 40, height: 40, dy: 0, gravity: 0.8, jump: -12 };
let groundHeight = 40;
let keys = {};

document.addEventListener('keydown', e => keys[e.code] = true);
document.addEventListener('keyup', e => keys[e.code] = false);

function update() {
  // Gravity
  player.dy += player.gravity;
  player.y += player.dy;

  // Jump
  if (keys['Space'] && player.y + player.height >= canvas.height - groundHeight) {
    player.dy = player.jump;
  }

  // Ground collision
  if (player.y + player.height > canvas.height - groundHeight) {
    player.y = canvas.height - groundHeight - player.height;
    player.dy = 0;
  }
}

function draw() {
  ctx.fillStyle = 'skyblue';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Ground
  ctx.fillStyle = 'green';
  ctx.fillRect(0, canvas.height - groundHeight, canvas.width, groundHeight);

  // Player
  ctx.fillStyle = 'red';
  ctx.fillRect(player.x, player.y, player.width, player.height);
}

function loop() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  update();
  draw();
  requestAnimationFrame(loop);
}

loop();