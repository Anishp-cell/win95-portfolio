/**
 * Windows 95 Retro Window Class
 * Manages rendering, dragging, resizing, maximizing, minimizing, depth, and taskbar status buttons.
 * Integrates GSAP animations and 98.css layout skins.
 */

// Global window registry to track z-index ordering and open states
window.Win95WindowManager = {
  windows: {},
  activeWindow: null,
  baseZIndex: 100,
  maxZIndex: 100,

  focus(winId) {
    const win = this.windows[winId];
    if (!win) return;

    // Remove active class from previous active window
    if (this.activeWindow && this.activeWindow !== win) {
      this.activeWindow.node.classList.remove('active');
      const prevTaskBtn = document.getElementById(`task-btn-${this.activeWindow.id}`);
      if (prevTaskBtn) prevTaskBtn.classList.remove('active');
    }

    // Set new active window
    this.activeWindow = win;
    this.maxZIndex += 1;
    win.node.style.zIndex = this.maxZIndex;
    win.node.classList.add('active');
    win.node.style.display = 'flex'; // Ensure visible

    const taskBtn = document.getElementById(`task-btn-${win.id}`);
    if (taskBtn) taskBtn.classList.add('active');
  },

  register(win) {
    this.windows[win.id] = win;
  },

  unregister(winId) {
    delete this.windows[winId];
    if (this.activeWindow && this.activeWindow.id === winId) {
      this.activeWindow = null;
      // Auto-focus next highest window
      let nextFocus = null;
      let maxZ = 0;
      for (const id in this.windows) {
        const w = this.windows[id];
        const z = parseInt(w.node.style.zIndex) || 0;
        if (z > maxZ) {
          maxZ = z;
          nextFocus = w;
        }
      }
      if (nextFocus) {
        this.focus(nextFocus.id);
      }
    }
  }
};

class Win95Window {
  constructor(id, title, contentHTML, options = {}) {
    this.id = id;
    this.title = title;
    this.contentHTML = contentHTML;
    this.options = Object.assign({
      width: 450,
      height: 320,
      x: null, // Centered by default
      y: null,
      resizable: true,
      minimizable: true,
      maximizable: true,
      icon: '📂',
      onClose: null
    }, options);

    this.isMaximized = false;
    this.isMinimized = false;
    
    // Store drag positions
    this.prevX = 0;
    this.prevY = 0;
    this.width = this.options.width;
    this.height = this.options.height;
    
    this.init();
  }

  init() {
    // If window already open, focus it
    if (window.Win95WindowManager.windows[this.id]) {
      const existing = window.Win95WindowManager.windows[this.id];
      if (existing.isMinimized) {
        existing.restore();
      } else {
        window.Win95WindowManager.focus(this.id);
      }
      return;
    }

    // Create DOM node using 98.css class definitions
    this.node = document.createElement('div');
    this.node.id = `window-${this.id}`;
    this.node.className = 'window win95-window';
    this.node.style.width = `${this.width}px`;
    this.node.style.height = `${this.height}px`;

    // Position coordinates
    const desktop = document.getElementById('desktop');
    const dWidth = desktop.clientWidth;
    const dHeight = desktop.clientHeight;
    
    const posX = this.options.x !== null ? this.options.x : (dWidth - this.width) / 2 + (Math.random() * 40 - 20);
    const posY = this.options.y !== null ? this.options.y : (dHeight - this.height) / 2 - 20 + (Math.random() * 40 - 20);
    
    // Cap positions inside the window viewports
    this.node.style.left = `${Math.max(10, Math.min(posX, dWidth - 50))}px`;
    this.node.style.top = `${Math.max(10, Math.min(posY, dHeight - 80))}px`;

    // Window Header Control Buttons
    let controlsHTML = '';
    if (this.options.minimizable) {
      controlsHTML += `<button aria-label="Minimize" class="min-btn"></button>`;
    }
    if (this.options.maximizable) {
      controlsHTML += `<button aria-label="Maximize" class="max-btn"></button>`;
    }
    controlsHTML += `<button aria-label="Close" class="close-btn"></button>`;

    // Format title bar layout for 98.css
    this.node.innerHTML = `
      <div class="title-bar">
        <div class="title-bar-text">
          <span class="window-header-icon" style="margin-right: 4px;">${this.options.icon}</span>
          <span>${this.title}</span>
        </div>
        <div class="title-bar-controls">${controlsHTML}</div>
      </div>
      <div class="window-body" style="flex-grow:1;display:flex;flex-direction:column;overflow:auto;margin:8px;height:calc(100% - 38px);">${this.contentHTML}</div>
      ${this.options.resizable ? '<div class="window-resize-handle"></div>' : ''}
    `;

    // Add CSS resize-handle styling dynamically if resizable
    if (this.options.resizable) {
      const handle = this.node.querySelector('.window-resize-handle');
      handle.style.cssText = 'position:absolute;width:12px;height:12px;right:0;bottom:0;cursor:se-resize;z-index:9999;';
    }

    document.getElementById('window-container').appendChild(this.node);
    window.Win95WindowManager.register(this);

    // Create Taskbar Button
    this.createTaskbarButton();

    // Bind event handlers
    this.bindEvents();
    
    // Auto-focus new window
    window.Win95WindowManager.focus(this.id);

    // --- GSAP Window Scale-In Transition ---
    // Try to find launching desktop icon origin coordinates
    const iconEl = document.querySelector(`.desktop-icon[data-section="${this.id}"]`);
    let originX = dWidth / 2;
    let originY = dHeight / 2;

    if (iconEl) {
      const rect = iconEl.getBoundingClientRect();
      originX = rect.left + rect.width / 2;
      originY = rect.top + rect.height / 2;
    }

    // Set relative transform-origin to folder center
    const relX = originX - posX;
    const relY = originY - posY;

    gsap.set(this.node, {
      transformOrigin: `${relX}px ${relY}px`,
      scale: 0.05,
      opacity: 0
    });

    gsap.to(this.node, {
      scale: 1,
      opacity: 1,
      duration: 0.28,
      ease: "back.out(1.2)"
    });
  }

  createTaskbarButton() {
    const container = document.getElementById('taskbar-tasks');
    const btn = document.createElement('button');
    btn.id = `task-btn-${this.id}`;
    btn.className = 'taskbar-task-btn';
    btn.innerHTML = `
      <span>${this.options.icon}</span>
      <span style="margin-left:4px;">${this.title}</span>
    `;
    btn.addEventListener('click', () => {
      if (window.Win95WindowManager.activeWindow === this && !this.isMinimized) {
        this.minimize();
      } else {
        if (this.isMinimized) {
          this.restore();
        } else {
          window.Win95WindowManager.focus(this.id);
        }
      }
    });
    container.appendChild(btn);
  }

  bindEvents() {
    const header = this.node.querySelector('.title-bar');
    const closeBtn = this.node.querySelector('.close-btn');
    const minBtn = this.node.querySelector('.min-btn');
    const maxBtn = this.node.querySelector('.max-btn');
    const resizeHandle = this.node.querySelector('.window-resize-handle');

    // Drag events
    header.addEventListener('mousedown', (e) => this.startDrag(e));
    header.addEventListener('touchstart', (e) => this.startDrag(e), { passive: false });

    // Focus on window click
    this.node.addEventListener('mousedown', () => {
      window.Win95WindowManager.focus(this.id);
    });

    // Close button
    if (closeBtn) {
      closeBtn.addEventListener('click', () => this.close());
    }

    // Minimize button
    if (minBtn) {
      minBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        this.minimize();
      });
    }

    // Maximize button
    if (maxBtn) {
      maxBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        this.toggleMaximize();
      });
    }

    // Double-click header to maximize
    if (this.options.maximizable) {
      header.addEventListener('dblclick', () => this.toggleMaximize());
    }

    // Resize handlers
    if (resizeHandle) {
      resizeHandle.addEventListener('mousedown', (e) => this.startResize(e));
    }
  }

  // --- Window Drag Engine ---
  startDrag(e) {
    if (this.isMaximized) return;
    
    // Bring window to focus
    window.Win95WindowManager.focus(this.id);
    
    // If clicking close/min/max buttons, don't drag
    if (e.target.tagName.toLowerCase() === 'button') return;
    
    e.preventDefault();
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;

    this.prevX = clientX;
    this.prevY = clientY;

    const dragMove = (moveEvt) => {
      const curX = moveEvt.touches ? moveEvt.touches[0].clientX : moveEvt.clientX;
      const curY = moveEvt.touches ? moveEvt.touches[0].clientY : moveEvt.clientY;

      const diffX = curX - this.prevX;
      const diffY = curY - this.prevY;

      this.prevX = curX;
      this.prevY = curY;

      const newLeft = this.node.offsetLeft + diffX;
      const newTop = this.node.offsetTop + diffY;

      // Restrict dragging completely off-screen
      const desktop = document.getElementById('desktop');
      this.node.style.left = `${Math.max(-this.width + 100, Math.min(newLeft, desktop.clientWidth - 50))}px`;
      this.node.style.top = `${Math.max(0, Math.min(newTop, desktop.clientHeight - 40))}px`;
    };

    const dragEnd = () => {
      document.removeEventListener('mousemove', dragMove);
      document.removeEventListener('mouseup', dragEnd);
      document.removeEventListener('touchmove', dragMove);
      document.removeEventListener('touchend', dragEnd);
    };

    document.addEventListener('mousemove', dragMove);
    document.addEventListener('mouseup', dragEnd);
    document.addEventListener('touchmove', dragMove, { passive: false });
    document.addEventListener('touchend', dragEnd);
  }

  // --- Window Resize Engine ---
  startResize(e) {
    e.preventDefault();
    e.stopPropagation();
    
    window.Win95WindowManager.focus(this.id);
    
    const startWidth = this.node.clientWidth;
    const startHeight = this.node.clientHeight;
    const startX = e.clientX;
    const startY = e.clientY;

    const resizeMove = (moveEvt) => {
      const curWidth = startWidth + (moveEvt.clientX - startX);
      const curHeight = startHeight + (moveEvt.clientY - startY);

      this.width = Math.max(this.options.width, curWidth);
      this.height = Math.max(this.options.height, curHeight);

      this.node.style.width = `${this.width}px`;
      this.node.style.height = `${this.height}px`;

      // Trigger custom resize callback (e.g. MS Paint canvas updates)
      const resizeEvent = new CustomEvent('window-resized', { detail: { width: this.width, height: this.height } });
      this.node.dispatchEvent(resizeEvent);
    };

    const resizeEnd = () => {
      document.removeEventListener('mousemove', resizeMove);
      document.removeEventListener('mouseup', resizeEnd);
    };

    document.addEventListener('mousemove', resizeMove);
    document.addEventListener('mouseup', resizeEnd);
  }

  // --- Window Control Functions ---
  close() {
    // Play error or close sound (handled by sound manager)
    if (window.playSystemSound) window.playSystemSound('close');

    // Remove taskbar button
    const taskBtn = document.getElementById(`task-btn-${this.id}`);
    if (taskBtn) taskBtn.remove();

    // Clean Registry
    window.Win95WindowManager.unregister(this.id);

    // Call close trigger
    if (this.options.onClose) {
      this.options.onClose();
    }

    // --- GSAP Window Scale-Out Transition ---
    const iconEl = document.querySelector(`.desktop-icon[data-section="${this.id}"]`);
    let originX = window.innerWidth / 2;
    let originY = window.innerHeight / 2;

    if (iconEl) {
      const rect = iconEl.getBoundingClientRect();
      originX = rect.left + rect.width / 2;
      originY = rect.top + rect.height / 2;
    }

    const posX = parseFloat(this.node.style.left);
    const posY = parseFloat(this.node.style.top);
    const relX = originX - posX;
    const relY = originY - posY;

    gsap.to(this.node, {
      transformOrigin: `${relX}px ${relY}px`,
      scale: 0.05,
      opacity: 0,
      duration: 0.24,
      ease: "power2.in",
      onComplete: () => {
        // Remove window node
        this.node.remove();
      }
    });
  }

  minimize() {
    if (window.playSystemSound) window.playSystemSound('min');
    
    this.node.style.display = 'none';
    this.isMinimized = true;

    // Toggle taskbar button pressed visual state
    const taskBtn = document.getElementById(`task-btn-${this.id}`);
    if (taskBtn) taskBtn.classList.remove('active');

    // Auto-focus the next window in stack
    window.Win95WindowManager.unregister(this.id);
    window.Win95WindowManager.register(this); // Re-add back to list
  }

  restore() {
    this.node.style.display = 'flex';
    this.isMinimized = false;
    window.Win95WindowManager.focus(this.id);
  }

  toggleMaximize() {
    if (!this.options.maximizable) return;

    if (this.isMaximized) {
      // Restore previous size
      this.node.style.top = this.restoredTop;
      this.node.style.left = this.restoredLeft;
      this.node.style.width = `${this.restoredWidth}px`;
      this.node.style.height = `${this.restoredHeight}px`;
      this.node.classList.remove('maximized');
      this.isMaximized = false;
    } else {
      // Save current coordinates
      this.restoredTop = this.node.style.top;
      this.restoredLeft = this.node.style.left;
      this.restoredWidth = this.node.clientWidth;
      this.restoredHeight = this.node.clientHeight;

      // Maximize fullscreen
      this.node.style.top = '0';
      this.node.style.left = '0';
      this.node.style.width = '100%';
      this.node.style.height = '100%';
      this.node.classList.add('maximized');
      this.isMaximized = true;
    }

    // Trigger resized bindings
    const resizeEvent = new CustomEvent('window-resized', { detail: { width: this.node.clientWidth, height: this.node.clientHeight } });
    this.node.dispatchEvent(resizeEvent);
  }
}

// Bind to window so global scripts can instantiate easily
window.Win95Window = Win95Window;
