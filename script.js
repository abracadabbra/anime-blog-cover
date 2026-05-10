// ===== Sakura Petal Particles =====
class SakuraCanvas {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.petals = [];
    this.resize();
    window.addEventListener('resize', () => this.resize());
  }

  resize() {
    this.canvas.width = window.innerWidth;
    this.canvas.height = window.innerHeight;
  }

  spawnPetal() {
    return {
      x: Math.random() * this.canvas.width,
      y: -20,
      size: Math.random() * 8 + 4,
      speedX: Math.random() * 1 - 0.5,
      speedY: Math.random() * 1.5 + 0.5,
      rotation: Math.random() * Math.PI * 2,
      rotSpeed: (Math.random() - 0.5) * 0.03,
      opacity: Math.random() * 0.5 + 0.2,
      wobble: Math.random() * Math.PI * 2,
      wobbleSpeed: Math.random() * 0.02 + 0.01,
    };
  }

  drawPetal(p) {
    this.ctx.save();
    this.ctx.translate(p.x, p.y);
    this.ctx.rotate(p.rotation);
    this.ctx.globalAlpha = p.opacity;

    // Petal shape
    this.ctx.beginPath();
    this.ctx.moveTo(0, 0);
    this.ctx.bezierCurveTo(p.size / 2, -p.size, p.size, -p.size / 2, 0, p.size);
    this.ctx.bezierCurveTo(-p.size, -p.size / 2, -p.size / 2, -p.size, 0, 0);
    this.ctx.fillStyle = `hsl(${340 + Math.random() * 20}, 80%, ${75 + Math.random() * 15}%)`;
    this.ctx.fill();

    this.ctx.restore();
  }

  update() {
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

    // Spawn new petals
    if (this.petals.length < 40 && Math.random() < 0.08) {
      this.petals.push(this.spawnPetal());
    }

    for (let i = this.petals.length - 1; i >= 0; i--) {
      const p = this.petals[i];
      p.wobble += p.wobbleSpeed;
      p.x += p.speedX + Math.sin(p.wobble) * 0.8;
      p.y += p.speedY;
      p.rotation += p.rotSpeed;

      if (p.y > this.canvas.height + 20 || p.x < -20 || p.x > this.canvas.width + 20) {
        this.petals.splice(i, 1);
        continue;
      }

      this.drawPetal(p);
    }
  }
}

// ===== Sparkle / Star Particles =====
class SparkleCanvas {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.stars = [];
    this.resize();
    window.addEventListener('resize', () => this.resize());
    this.init();
  }

  resize() {
    this.canvas.width = window.innerWidth;
    this.canvas.height = window.innerHeight;
  }

  init() {
    for (let i = 0; i < 80; i++) {
      this.stars.push({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        size: Math.random() * 2.5 + 0.5,
        opacity: Math.random(),
        opacityDir: Math.random() > 0.5 ? 1 : -1,
        speed: Math.random() * 0.005 + 0.002,
        color: ['#ff6b9d', '#c3aed6', '#7ec8e3', '#fff', '#b44dff'][Math.floor(Math.random() * 5)],
      });
    }
  }

  update() {
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

    for (const s of this.stars) {
      s.opacity += s.speed * s.opacityDir;
      if (s.opacity >= 1) { s.opacity = 1; s.opacityDir = -1; }
      if (s.opacity <= 0.1) { s.opacity = 0.1; s.opacityDir = 1; }

      this.ctx.save();
      this.ctx.globalAlpha = s.opacity;
      this.ctx.fillStyle = s.color;
      this.ctx.shadowColor = s.color;
      this.ctx.shadowBlur = s.size * 4;

      // 4-point star shape
      this.ctx.beginPath();
      const outerR = s.size;
      const innerR = s.size * 0.4;
      for (let j = 0; j < 4; j++) {
        const angle = (j * Math.PI) / 2;
        this.ctx.lineTo(s.x + Math.cos(angle) * outerR, s.y + Math.sin(angle) * outerR);
        const midAngle = angle + Math.PI / 4;
        this.ctx.lineTo(s.x + Math.cos(midAngle) * innerR, s.y + Math.sin(midAngle) * innerR);
      }
      this.ctx.closePath();
      this.ctx.fill();
      this.ctx.restore();
    }
  }
}

// ===== Typewriter Effect =====
class Typewriter {
  constructor(element, text, speed = 150) {
    this.element = element;
    this.text = text;
    this.speed = speed;
    this.index = 0;
    this.cursor = document.createElement('span');
    this.cursor.className = 'cursor';
    this.done = false;
  }

  start() {
    this.element.textContent = '';
    this.element.appendChild(this.cursor);
    this.type();
  }

  type() {
    if (this.index < this.text.length) {
      this.element.insertBefore(
        document.createTextNode(this.text[this.index]),
        this.cursor
      );
      this.index++;
      setTimeout(() => this.type(), this.speed);
    } else {
      this.done = true;
      // Remove cursor after 3 seconds
      setTimeout(() => {
        this.cursor.style.opacity = '0';
        this.cursor.style.transition = 'opacity 0.5s';
      }, 3000);
    }
  }
}

// ===== Scroll Reveal =====
function setupScrollReveal() {
  const cards = document.querySelectorAll('.post-card');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        entry.target.style.animationDelay = `${i * 0.1}s`;
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  cards.forEach(card => observer.observe(card));
}

// ===== Navbar Scroll =====
function setupNavbar() {
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
  });

  // Mobile toggle
  const toggle = document.getElementById('nav-toggle');
  const links = document.querySelector('.nav-links');
  toggle.addEventListener('click', () => {
    links.classList.toggle('open');
  });
}

// ===== Main Animation Loop =====
function main() {
  const sakuraCanvas = new SakuraCanvas(document.getElementById('sakura-canvas'));
  const sparkleCanvas = new SparkleCanvas(document.getElementById('sparkle-canvas'));

  function animate() {
    sakuraCanvas.update();
    sparkleCanvas.update();
    requestAnimationFrame(animate);
  }
  animate();

  // Typewriter for hero title
  const title = document.getElementById('hero-title');
  const tw = new Typewriter(title, '梦境笔记', 200);
  setTimeout(() => tw.start(), 500);

  // Scroll reveal
  setupScrollReveal();

  // Navbar
  setupNavbar();
}

document.addEventListener('DOMContentLoaded', main);
