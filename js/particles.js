(function() {
  const canvas = document.getElementById('particles-canvas');
  if (!canvas) return;
  
  let ctx = canvas.getContext('2d');
  let width = window.innerWidth;
  let height = window.innerHeight;
  
  function resizeCanvas() {
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = width;
    canvas.height = height;
  }
  window.addEventListener('resize', resizeCanvas);
  resizeCanvas();
  
  const PARTICLE_COUNT = 140;
  let particles = [];
  let mouseX = width / 2;
  let mouseY = height / 2;
  let mousePresent = false;
  
  window.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    mousePresent = true;
  });
  window.addEventListener('mouseleave', () => {
    mousePresent = false;
  });
  
  class OvalParticle {
    constructor(x, y, vx, vy, sizeW, sizeH, color) {
      this.x = x;
      this.y = y;
      this.vx = vx;
      this.vy = vy;
      this.sizeW = sizeW;
      this.sizeH = sizeH;
      this.color = color;
      this.angle = Math.atan2(vy, vx);
      this.opacity = 0.5 + Math.random() * 0.4;
    }
    
    update() {
      if (mousePresent) {
        const dx = mouseX - this.x;
        const dy = mouseY - this.y;
        const dist = Math.hypot(dx, dy);
        if (dist < 180) {
          const force = (1 - dist / 180) * 0.12;
          const angleToMouse = Math.atan2(dy, dx);
          this.vx += Math.cos(angleToMouse) * force;
          this.vy += Math.sin(angleToMouse) * force;
        }
        if (dist < 45) {
          const pushForce = 0.12;
          const angleAway = Math.atan2(dy, dx) + Math.PI;
          this.vx += Math.cos(angleAway) * pushForce;
          this.vy += Math.sin(angleAway) * pushForce;
        }
      }
      
      this.vx *= 0.99;
      this.vy *= 0.99;
      
      this.x += this.vx;
      this.y += this.vy;
      
      if (this.x < 5) { this.x = 5; this.vx *= -0.96; }
      if (this.x > width - 5) { this.x = width - 5; this.vx *= -0.96; }
      if (this.y < 5) { this.y = 5; this.vy *= -0.96; }
      if (this.y > height - 5) { this.y = height - 5; this.vy *= -0.96; }
      
      if (Math.hypot(this.vx, this.vy) > 0.08) {
        this.angle = Math.atan2(this.vy, this.vx);
      }
      
      this.opacity = 0.5 + Math.sin(Date.now() * 0.002 * this.sizeW) * 0.2;
    }
    
    draw(ctx) {
      ctx.save();
      ctx.translate(this.x, this.y);
      ctx.rotate(this.angle);
      ctx.beginPath();
      ctx.ellipse(0, 0, this.sizeW, this.sizeH, 0, 0, Math.PI * 2);
      ctx.fillStyle = this.color;
      ctx.globalAlpha = this.opacity;
      ctx.shadowBlur = 12;
      ctx.shadowColor = this.color;
      ctx.fill();
      ctx.beginPath();
      ctx.ellipse(0, 0, this.sizeW * 0.65, this.sizeH * 0.65, 0, 0, Math.PI * 2);
      ctx.fillStyle = this.color;
      ctx.globalAlpha = this.opacity * 0.5;
      ctx.fill();
      ctx.restore();
    }
  }
  
  function initParticles() {
    particles = [];
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const widthOval = Math.random() * 5 + 2.5;
      const heightOval = Math.random() * 3 + 1.2;
      let colorChoice;
      const randCol = Math.random();
      if (randCol < 0.6) colorChoice = '#5ea1ff';
      else if (randCol < 0.85) colorChoice = '#56e1b0';
      else colorChoice = '#c084fc';
      
      const x = Math.random() * width;
      const y = Math.random() * height;
      const vx = (Math.random() - 0.5) * 1.2;
      const vy = (Math.random() - 0.5) * 1.2;
      particles.push(new OvalParticle(x, y, vx, vy, widthOval, heightOval, colorChoice));
    }
  }
  
  function drawConnections() {
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.hypot(dx, dy);
        const maxDist = 135;
        if (dist < maxDist) {
          const intensity = 1 - dist / maxDist;
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          const gradient = ctx.createLinearGradient(particles[i].x, particles[i].y, particles[j].x, particles[j].y);
          gradient.addColorStop(0, particles[i].color);
          gradient.addColorStop(1, particles[j].color);
          ctx.strokeStyle = gradient;
          ctx.globalAlpha = intensity * 0.28;
          ctx.lineWidth = 1.2;
          ctx.stroke();
        }
      }
    }
  }
  
  function animateParticles() {
    if (!ctx) return;
    ctx.clearRect(0, 0, width, height);
    ctx.fillStyle = 'rgba(7, 11, 23, 0.12)';
    ctx.fillRect(0, 0, width, height);
    
    for (let p of particles) {
      p.update();
      p.draw(ctx);
    }
    
    drawConnections();
    
    if (mousePresent) {
      for (let i = 0; i < 3; i++) {
        const angle = Math.random() * Math.PI * 2;
        const rad = Math.random() * 18;
        const xOff = mouseX + Math.cos(angle) * rad;
        const yOff = mouseY + Math.sin(angle) * rad;
        ctx.beginPath();
        ctx.arc(xOff, yOff, Math.random() * 2.5 + 0.8, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(94, 161, 255, ${Math.random() * 0.5})`;
        ctx.fill();
      }
      for (let p of particles) {
        const dx = mouseX - p.x;
        const dy = mouseY - p.y;
        const distToMouse = Math.hypot(dx, dy);
        if (distToMouse < 100 && distToMouse > 18) {
          const angleTo = Math.atan2(dy, dx);
          p.vx += Math.cos(angleTo) * 0.08;
          p.vy += Math.sin(angleTo) * 0.08;
          const maxSpeed = 3.2;
          if (Math.abs(p.vx) > maxSpeed) p.vx = p.vx > 0 ? maxSpeed : -maxSpeed;
          if (Math.abs(p.vy) > maxSpeed) p.vy = p.vy > 0 ? maxSpeed : -maxSpeed;
        }
      }
    }
    
    requestAnimationFrame(animateParticles);
  }
  
  window.addEventListener('resize', () => {
    resizeCanvas();
    initParticles();
  });
  
  initParticles();
  animateParticles();
})();