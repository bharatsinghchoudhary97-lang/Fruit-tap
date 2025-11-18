const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
function resize(){canvas.width=window.innerWidth;canvas.height=window.innerHeight;}
resize(); window.onresize=resize;

let fruits=[];
let score=0;

function spawnFruit(){
  fruits.push({
    x: Math.random()*canvas.width,
    y: canvas.height+50,
    speed: 2 + Math.random()*3,
    r: 30
  });
}

setInterval(spawnFruit,700);

canvas.addEventListener('pointerdown', e=>{
  const x=e.clientX, y=e.clientY;
  fruits = fruits.filter(f=>{
    const hit = Math.hypot(f.x-x, f.y-y) < f.r;
    if(hit) score++;
    return !hit;
  });
});

function loop(){
  ctx.clearRect(0,0,canvas.width,canvas.height);
  ctx.fillStyle='black';
  ctx.font='30px Arial';
  ctx.fillText('Score: '+score,20,40);

  ctx.fillStyle='red';
  fruits.forEach(f=>{
    f.y -= f.speed;
    ctx.beginPath();
    ctx.arc(f.x,f.y,f.r,0,Math.PI*2);
    ctx.fill();
  });
  fruits = fruits.filter(f=>f.y+f.r>0);
  requestAnimationFrame(loop);
}
loop();