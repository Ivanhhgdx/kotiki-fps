const canvas = document.getElementById('scene');
const ctx = canvas.getContext('2d');

const hudFps = document.getElementById('fps');
const hudCount = document.getElementById('count');
const hudStatus = document.getElementById('status');

const sideResult = document.getElementById('sideResult');
const resultModal = document.getElementById('resultModal');
const resultText = document.getElementById('resultText');
const closeResult = document.getElementById('closeResult');
const confetti = document.getElementById('confetti');

const startBtn = document.getElementById('startBtn');
const restartBtn = document.getElementById('restartBtn');

const cats = [];

let running = false;
let lastTime = performance.now();
let fpsAvg = 60;
let maxCount = 0;
let spawnRate = 120;
let spriteIndex = 0;

const clamp = (v, min) => Math.max(min, v);

const spriteSources = [
  '../assets/images/47526C64-A4D9-41C7-A747-43F6A9676D08.png',
  '../assets/images/D64C2588-8405-4993-8F83-E35668AF524B.png',
  '../assets/images/48609B16-6CB2-42A7-9937-62F6BC118127.png'
];

const sprites = spriteSources.map((src) => {
  const img = new Image();
  img.src = src;
  return img;
});

function resize() {
  const dpr = window.devicePixelRatio || 1;
  canvas.width = Math.floor(window.innerWidth * dpr);
  canvas.height = Math.floor(window.innerHeight * dpr);
  canvas.style.width = `${window.innerWidth}px`;
  canvas.style.height = `${window.innerHeight}px`;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}

window.addEventListener('resize', resize);
resize();

function reset() {
  cats.length = 0;
  maxCount = 0;
  spawnRate = 120;
  fpsAvg = 60;
  lastTime = performance.now();
  spriteIndex = 0;
  hudStatus.textContent = 'Готово';
  hudCount.textContent = 'Котиков: 0';
  hudFps.textContent = 'FPS: —';
  sideResult.textContent = 'Результат появится после теста.';
  resultModal.classList.add('hidden');
}

function addCats(amount) {
  const width = canvas.width / (window.devicePixelRatio || 1);
  const height = canvas.height / (window.devicePixelRatio || 1);
  const originX = width * 0.5;
  const originY = height * 0.5;
  for (let i = 0; i < amount; i += 1) {
    const sprite = sprites[spriteIndex % sprites.length];
    spriteIndex += 1;
    const angle = Math.random() * Math.PI * 2;
    const speed = 0.6 + Math.random() * 1.8;
    cats.push({
      x: originX + (Math.random() - 0.5) * 10,
      y: originY + (Math.random() - 0.5) * 10,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      size: 22 + Math.random() * 22,
      sprite
    });
  }
}

function update(dt) {
  const width = canvas.width / (window.devicePixelRatio || 1);
  const height = canvas.height / (window.devicePixelRatio || 1);

  for (const cat of cats) {
    cat.x += cat.vx * dt;
    cat.y += cat.vy * dt;
    if (cat.x < -cat.size) cat.x = width + cat.size;
    if (cat.x > width + cat.size) cat.x = -cat.size;
    if (cat.y < -cat.size) cat.y = height + cat.size;
    if (cat.y > height + cat.size) cat.y = -cat.size;
  }
}

function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  for (const cat of cats) {
    if (cat.sprite.complete && cat.sprite.naturalWidth > 0) {
      ctx.drawImage(cat.sprite, cat.x, cat.y, cat.size, cat.size);
    }
  }
}

function launchConfetti() {
  confetti.innerHTML = '';
  const colors = ['#ffb347', '#ff7a3d', '#7bc8f6', '#7bd389', '#f7d26a'];
  const pieces = 80;
  for (let i = 0; i < pieces; i += 1) {
    const piece = document.createElement('span');
    piece.className = 'confetti-piece';
    piece.style.left = `${Math.random() * 100}%`;
    piece.style.background = colors[i % colors.length];
    piece.style.transform = `rotate(${Math.random() * 360}deg)`;
    piece.style.animationDelay = `${Math.random() * 0.6}s`;
    piece.style.animationDuration = `${2 + Math.random() * 1.2}s`;
    piece.style.width = `${6 + Math.random() * 6}px`;
    piece.style.height = `${10 + Math.random() * 10}px`;
    confetti.appendChild(piece);
  }
}

function stopTest(reason) {
  running = false;
  const text = `${reason}. Максимум: ${maxCount} котиков.`;
  sideResult.textContent = text;
  resultText.textContent = text;
  launchConfetti();
  resultModal.classList.remove('hidden');
}

function loop(now) {
  if (!running) return;

  const dt = Math.max(1, now - lastTime);
  lastTime = now;

  const fps = 1000 / clamp(dt, 6);
  fpsAvg = fpsAvg * 0.85 + fps * 0.15;

  addCats(Math.floor(spawnRate));
  spawnRate += 10;

  update(dt * 0.06);
  draw();

  if (cats.length > maxCount) maxCount = cats.length;

  hudFps.textContent = `FPS: ${fpsAvg.toFixed(0)}`;
  hudCount.textContent = `Котиков: ${cats.length}`;
  hudStatus.textContent = 'Тестирование';

  if (fpsAvg <= 1) {
    stopTest('FPS = 1');
    return;
  }

  requestAnimationFrame(loop);
}

startBtn.addEventListener('click', () => {
  reset();
  running = true;
  requestAnimationFrame(loop);
});

restartBtn.addEventListener('click', () => {
  reset();
  running = true;
  requestAnimationFrame(loop);
});

closeResult.addEventListener('click', () => {
  resultModal.classList.add('hidden');
});

Promise.all(sprites.map((img) => new Promise((resolve) => {
  img.onload = () => resolve();
  img.onerror = () => resolve();
}))).then(() => {
  hudStatus.textContent = 'Готово';
});
