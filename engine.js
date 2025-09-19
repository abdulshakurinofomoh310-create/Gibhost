const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
canvas.width = 800;
canvas.height = 600;

function start() {
  ctx.fillStyle = 'lime';
  ctx.font = '30px Arial';
  ctx.fillText('Game Engine Ready!', 250, 300);
}

start();