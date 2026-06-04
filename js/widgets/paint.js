/**
 * MS Paint Retro Drawing Canvas Widget Logic
 */

class RetroPaint {
  constructor(windowNode) {
    this.windowNode = windowNode;
    this.canvasContainer = windowNode.querySelector('.paint-canvas-container');
    this.canvas = windowNode.querySelector('.paint-canvas');
    this.ctx = this.canvas.getContext('2d');
    
    // UI controls
    this.colorPreview = windowNode.querySelector('.paint-selected-preview');
    this.clearBtn = windowNode.querySelector('#paint-clear-btn');
    
    // Configuration states
    this.isDrawing = false;
    this.currentColor = '#000000';
    this.currentBrushSize = 4;
    this.activeTool = 'brush'; // 'brush' or 'eraser'
    
    this.init();
  }

  init() {
    // Set standard resolution for canvas
    this.canvas.width = 380;
    this.canvas.height = 240;
    
    // Fill canvas background with white
    this.clearCanvas();

    // Setup mouse draw handlers
    this.canvas.addEventListener('mousedown', (e) => this.startDraw(e));
    this.canvas.addEventListener('mousemove', (e) => this.draw(e));
    document.addEventListener('mouseup', () => this.stopDraw());

    // Setup touch handlers for mobile support
    this.canvas.addEventListener('touchstart', (e) => this.startDraw(e), { passive: false });
    this.canvas.addEventListener('touchmove', (e) => this.draw(e), { passive: false });
    document.addEventListener('touchend', () => this.stopDraw());

    // Tool toggles click listeners
    const tools = this.windowNode.querySelectorAll('.paint-tool-btn[data-tool]');
    tools.forEach(t => {
      t.addEventListener('click', (e) => {
        // Toggle pressed state
        tools.forEach(btn => btn.classList.remove('pressed'));
        e.currentTarget.classList.add('pressed');
        
        this.activeTool = e.currentTarget.getAttribute('data-tool');
        if (this.activeTool === 'eraser') {
          this.ctx.strokeStyle = '#ffffff';
        } else {
          this.ctx.strokeStyle = this.currentColor;
        }
      });
    });

    // Brush sizes selection click listeners
    const sizes = this.windowNode.querySelectorAll('.paint-tool-btn[data-size]');
    sizes.forEach(s => {
      s.addEventListener('click', (e) => {
        sizes.forEach(btn => btn.classList.remove('pressed'));
        e.currentTarget.classList.add('pressed');
        this.currentBrushSize = parseInt(e.currentTarget.getAttribute('data-size'));
      });
    });

    // Color Swatches selection click listeners
    const swatches = this.windowNode.querySelectorAll('.paint-color-swatch');
    swatches.forEach(sw => {
      sw.addEventListener('click', (e) => {
        const rgb = e.currentTarget.style.backgroundColor;
        this.currentColor = rgb;
        this.colorPreview.style.backgroundColor = rgb;
        
        // Force brush tool on color click
        if (this.activeTool === 'eraser') {
          const brushBtn = this.windowNode.querySelector('[data-tool="brush"]');
          if (brushBtn) brushBtn.click();
        }
        
        this.ctx.strokeStyle = rgb;
      });
    });

    // Clear Button listener
    if (this.clearBtn) {
      this.clearBtn.addEventListener('click', () => this.clearCanvas());
    }

    // Capture custom window resizing events to resize the canvas dynamically
    this.windowNode.addEventListener('window-resized', (e) => {
      this.resizeCanvas(e.detail.width, e.detail.height);
    });
  }

  getCoordinates(e) {
    const rect = this.canvas.getBoundingClientRect();
    
    // Support touch layouts
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;

    return {
      x: (clientX - rect.left) * (this.canvas.width / rect.width),
      y: (clientY - rect.top) * (this.canvas.height / rect.height)
    };
  }

  startDraw(e) {
    e.preventDefault();
    this.isDrawing = true;
    const coords = this.getCoordinates(e);
    
    this.ctx.beginPath();
    this.ctx.moveTo(coords.x, coords.y);
    
    // Draw initial dot on point click
    this.ctx.lineCap = 'round';
    this.ctx.lineJoin = 'round';
    this.ctx.lineWidth = this.currentBrushSize;
    this.ctx.strokeStyle = this.activeTool === 'eraser' ? '#ffffff' : this.currentColor;
    
    this.ctx.lineTo(coords.x, coords.y);
    this.ctx.stroke();
  }

  draw(e) {
    if (!this.isDrawing) return;
    e.preventDefault();
    const coords = this.getCoordinates(e);

    this.ctx.lineTo(coords.x, coords.y);
    this.ctx.stroke();
  }

  stopDraw() {
    this.isDrawing = false;
    this.ctx.closePath();
  }

  clearCanvas() {
    this.ctx.fillStyle = '#ffffff';
    this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
  }

  // Preservation resizing handler
  resizeCanvas(windowWidth, windowHeight) {
    // Temporary backup canvas content
    const tempCanvas = document.createElement('canvas');
    tempCanvas.width = this.canvas.width;
    tempCanvas.height = this.canvas.height;
    const tempCtx = tempCanvas.getContext('2d');
    tempCtx.drawImage(this.canvas, 0, 0);

    // Compute new bounds based on surrounding container size
    const newWidth = Math.max(260, windowWidth - 75);
    const newHeight = Math.max(140, windowHeight - 90);

    this.canvas.width = newWidth;
    this.canvas.height = newHeight;

    // Fill white & restore drawn pixels
    this.clearCanvas();
    this.ctx.drawImage(tempCanvas, 0, 0);
  }
}

window.RetroPaint = RetroPaint;
