/**
 * Neko the Pixel Cat - Classic 90s Screen Toy
 * Walks toward the cursor, scratches itself, and sleeps when idle.
 */

class NekoPet {
  constructor(desktopNode) {
    this.desktop = desktopNode;
    this.node = document.createElement('div');
    this.node.className = 'neko-pet';
    this.desktop.appendChild(this.node);

    // Initial position on the right background
    this.x = window.innerWidth - 100;
    this.y = 120;
    
    // Target position (mouse coordinates)
    this.targetX = this.x;
    this.targetY = this.y;

    // Movement attributes
    this.speed = 3.5; // Pixels per frame
    this.state = 'sit'; // 'sit', 'chasing', 'yawn', 'sleep'
    
    // Timers & counters
    this.idleTime = 0;
    this.tick = 0;
    this.lastMoveTime = Date.now();

    // Sprite frames
    this.sprites = {
      sit: `
        <svg viewBox="0 0 16 16" width="32" height="32">
          <rect x="6" y="6" width="4" height="8" fill="#f3f3f3" />
          <rect x="5" y="4" width="6" height="5" fill="#fde0c5" />
          <rect x="4" y="2" width="2" height="2" fill="#f3f3f3" />
          <rect x="10" y="2" width="2" height="2" fill="#f3f3f3" />
          <rect x="6" y="6" width="1" height="1" fill="#000" />
          <rect x="9" y="6" width="1" height="1" fill="#000" />
          <rect x="7" y="7" width="2" height="1" fill="#ff9999" />
          <rect x="5" y="14" width="2" height="2" fill="#bbb" />
          <rect x="9" y="14" width="2" height="2" fill="#bbb" />
          <rect x="3" y="10" width="3" height="2" fill="#bbb" /> <!-- Tail -->
        </svg>
      `,
      walkLeft1: `
        <svg viewBox="0 0 16 16" width="32" height="32">
          <rect x="4" y="6" width="8" height="6" fill="#f3f3f3" />
          <rect x="2" y="4" width="5" height="5" fill="#fde0c5" />
          <rect x="2" y="2" width="1" height="2" fill="#f3f3f3" />
          <rect x="5" y="2" width="1" height="2" fill="#f3f3f3" />
          <rect x="3" y="6" width="1" height="1" fill="#000" />
          <rect x="12" y="7" width="3" height="1" fill="#bbb" /> <!-- Tail -->
          <rect x="4" y="12" width="2" height="3" fill="#bbb" /> <!-- Leg L -->
          <rect x="10" y="12" width="2" height="2" fill="#888" /> <!-- Leg R -->
        </svg>
      `,
      walkLeft2: `
        <svg viewBox="0 0 16 16" width="32" height="32">
          <rect x="4" y="6" width="8" height="6" fill="#f3f3f3" />
          <rect x="2" y="4" width="5" height="5" fill="#fde0c5" />
          <rect x="2" y="2" width="1" height="2" fill="#f3f3f3" />
          <rect x="5" y="2" width="1" height="2" fill="#f3f3f3" />
          <rect x="3" y="6" width="1" height="1" fill="#000" />
          <rect x="12" y="6" width="3" height="2" fill="#bbb" /> <!-- Tail -->
          <rect x="4" y="12" width="2" height="2" fill="#888" />
          <rect x="10" y="12" width="2" height="3" fill="#bbb" />
        </svg>
      `,
      walkRight1: `
        <svg viewBox="0 0 16 16" width="32" height="32">
          <rect x="4" y="6" width="8" height="6" fill="#f3f3f3" />
          <rect x="9" y="4" width="5" height="5" fill="#fde0c5" />
          <rect x="10" y="2" width="1" height="2" fill="#f3f3f3" />
          <rect x="13" y="2" width="1" height="2" fill="#f3f3f3" />
          <rect x="12" y="6" width="1" height="1" fill="#000" />
          <rect x="1" y="7" width="3" height="1" fill="#bbb" /> <!-- Tail -->
          <rect x="4" y="12" width="2" height="3" fill="#bbb" />
          <rect x="10" y="12" width="2" height="2" fill="#888" />
        </svg>
      `,
      walkRight2: `
        <svg viewBox="0 0 16 16" width="32" height="32">
          <rect x="4" y="6" width="8" height="6" fill="#f3f3f3" />
          <rect x="9" y="4" width="5" height="5" fill="#fde0c5" />
          <rect x="10" y="2" width="1" height="2" fill="#f3f3f3" />
          <rect x="13" y="2" width="1" height="2" fill="#f3f3f3" />
          <rect x="12" y="6" width="1" height="1" fill="#000" />
          <rect x="1" y="6" width="3" height="2" fill="#bbb" /> <!-- Tail -->
          <rect x="4" y="12" width="2" height="2" fill="#888" />
          <rect x="10" y="12" width="2" height="3" fill="#bbb" />
        </svg>
      `,
      walkUp1: `
        <svg viewBox="0 0 16 16" width="32" height="32">
          <rect x="5" y="5" width="6" height="7" fill="#f3f3f3" />
          <rect x="5" y="3" width="6" height="3" fill="#fde0c5" />
          <rect x="4" y="1" width="1" height="2" fill="#f3f3f3" />
          <rect x="11" y="1" width="1" height="2" fill="#f3f3f3" />
          <rect x="7" y="12" width="2" height="3" fill="#bbb" /> <!-- Tail -->
        </svg>
      `,
      walkUp2: `
        <svg viewBox="0 0 16 16" width="32" height="32">
          <rect x="5" y="5" width="6" height="7" fill="#f3f3f3" />
          <rect x="5" y="3" width="6" height="3" fill="#fde0c5" />
          <rect x="4" y="1" width="1" height="2" fill="#f3f3f3" />
          <rect x="11" y="1" width="1" height="2" fill="#f3f3f3" />
          <rect x="7" y="12" width="2" height="2" fill="#bbb" />
        </svg>
      `,
      sleep1: `
        <svg viewBox="0 0 16 16" width="32" height="32">
          <rect x="4" y="8" width="8" height="6" fill="#f3f3f3" />
          <rect x="6" y="6" width="4" height="4" fill="#fde0c5" />
          <!-- Snore indicator bubble -->
          <text x="11" y="5" font-size="6px" fill="#00f" font-family="monospace">z</text>
        </svg>
      `,
      sleep2: `
        <svg viewBox="0 0 16 16" width="32" height="32">
          <rect x="4" y="8" width="8" height="6" fill="#f3f3f3" />
          <rect x="6" y="6" width="4" height="4" fill="#fde0c5" />
          <!-- Bigger snore -->
          <text x="11" y="4" font-size="7px" fill="#00f" font-family="monospace">Z</text>
        </svg>
      `
    };

    this.init();
  }

  init() {
    // Bind coordinates on cursor movement
    document.addEventListener('mousemove', (e) => {
      // Offset Neko slightly relative to cursor so it does not hide elements
      this.targetX = e.clientX - 16;
      this.targetY = e.clientY - 16;
      this.lastMoveTime = Date.now();
      
      if (this.state === 'sleep') {
        this.state = 'sit';
        this.idleTime = 0;
      }
    });

    // Start running loops
    this.updatePosition();
    this.updateAnimation();
  }

  updatePosition() {
    const dx = this.targetX - this.x;
    const dy = this.targetY - this.y;
    const dist = Math.sqrt(dx * dx + dy * dy);

    if (dist > 15) {
      this.state = 'chasing';
      
      const angle = Math.atan2(dy, dx);
      this.x += Math.cos(angle) * this.speed;
      this.y += Math.sin(angle) * this.speed;

      // Bound inside desktop workspace
      this.x = Math.max(10, Math.min(this.x, window.innerWidth - 45));
      this.y = Math.max(10, Math.min(this.y, window.innerHeight - 80));

      this.node.style.left = `${this.x}px`;
      this.node.style.top = `${this.y}px`;
    } else {
      if (this.state === 'chasing') {
        this.state = 'sit';
      }
      
      // Calculate idle duration
      const idleElapsed = (Date.now() - this.lastMoveTime) / 1000;
      if (idleElapsed > 5) {
        this.state = 'sleep';
      }
    }

    setTimeout(() => this.updatePosition(), 1000 / 60); // 60 FPS movement loop
  }

  updateAnimation() {
    this.tick = (this.tick + 1) % 2;
    let spriteHTML = this.sprites.sit;

    const dx = this.targetX - this.x;
    const dy = this.targetY - this.y;

    if (this.state === 'chasing') {
      if (Math.abs(dx) > Math.abs(dy)) {
        // Horizontal walk
        if (dx < 0) {
          spriteHTML = this.tick === 0 ? this.sprites.walkLeft1 : this.sprites.walkLeft2;
        } else {
          spriteHTML = this.tick === 0 ? this.sprites.walkRight1 : this.sprites.walkRight2;
        }
      } else {
        // Vertical walk
        if (dy < 0) {
          spriteHTML = this.tick === 0 ? this.sprites.walkUp1 : this.sprites.walkUp2;
        } else {
          // Standard downward walk
          spriteHTML = this.tick === 0 ? this.sprites.walkRight1 : this.sprites.walkRight2;
        }
      }
    } else if (this.state === 'sleep') {
      spriteHTML = this.tick === 0 ? this.sprites.sleep1 : this.sprites.sleep2;
    } else {
      spriteHTML = this.sprites.sit;
    }

    this.node.innerHTML = spriteHTML;

    // Slower tick rate for leg frames swap (200ms)
    setTimeout(() => this.updateAnimation(), 200);
  }
}

window.NekoPet = NekoPet;
