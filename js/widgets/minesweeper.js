/**
 * Minesweeper Retro Minigame Widget Logic
 * Standard Beginner Mode: 9x9 board with 10 mines.
 */

class RetroMinesweeper {
  constructor(windowNode) {
    this.windowNode = windowNode;
    this.gridElement = windowNode.querySelector('.minesweeper-grid');
    this.smileyBtn = windowNode.querySelector('.minesweeper-smiley');
    this.mineCounter = windowNode.querySelector('#mine-count');
    this.timerDisplay = windowNode.querySelector('#game-time');
    
    this.rows = 9;
    this.cols = 9;
    this.minesNum = 10;
    
    this.grid = [];
    this.gameOver = false;
    this.timer = 0;
    this.timerInterval = null;
    this.minesRemaining = this.minesNum;
    this.revealedCount = 0;

    this.init();
  }

  init() {
    this.smileyBtn.addEventListener('click', () => this.resetGame());
    this.resetGame();
  }

  resetGame() {
    this.gameOver = false;
    this.minesRemaining = this.minesNum;
    this.revealedCount = 0;
    this.mineCounter.textContent = String(this.minesRemaining).padStart(3, '0');
    
    // Reset timer
    this.timer = 0;
    this.timerDisplay.textContent = '000';
    clearInterval(this.timerInterval);
    this.timerInterval = null;

    // Reset smiley icon
    this.smileyBtn.textContent = '🙂';

    // Clear grid UI
    this.gridElement.innerHTML = '';
    this.gridElement.style.gridTemplateColumns = `repeat(${this.cols}, 20px)`;
    this.gridElement.style.gridTemplateRows = `repeat(${this.rows}, 20px)`;

    // Construct grid data structures
    this.grid = [];
    for (let r = 0; r < this.rows; r++) {
      this.grid[r] = [];
      for (let c = 0; c < this.cols; c++) {
        const cell = {
          row: r,
          col: c,
          isMine: false,
          isRevealed: false,
          isFlagged: false,
          neighborMines: 0,
          element: null
        };

        const div = document.createElement('div');
        div.className = 'minesweeper-cell';
        div.dataset.row = r;
        div.dataset.col = c;
        
        // Handle clicks
        div.addEventListener('click', (e) => this.leftClickCell(r, c));
        div.addEventListener('contextmenu', (e) => {
          e.preventDefault();
          this.rightClickCell(r, c);
        });

        // Face changes during clicks
        div.addEventListener('mousedown', (e) => {
          if (e.button === 0 && !this.gameOver && !cell.isRevealed) {
            this.smileyBtn.textContent = '😮';
          }
        });

        this.gridElement.appendChild(div);
        cell.element = div;
        this.grid[r][c] = cell;
      }
    }

    // Distribute Mines randomly
    let placedMines = 0;
    while (placedMines < this.minesNum) {
      const r = Math.floor(Math.random() * this.rows);
      const c = Math.floor(Math.random() * this.cols);

      if (!this.grid[r][c].isMine) {
        this.grid[r][c].isMine = true;
        placedMines++;
      }
    }

    // Precalculate neighbors value counts
    for (let r = 0; r < this.rows; r++) {
      for (let c = 0; c < this.cols; c++) {
        if (!this.grid[r][c].isMine) {
          this.grid[r][c].neighborMines = this.countNeighbors(r, c);
        }
      }
    }
  }

  countNeighbors(r, c) {
    let count = 0;
    for (let dr = -1; dr <= 1; dr++) {
      for (let dc = -1; dc <= 1; dc++) {
        const nr = r + dr;
        const nc = c + dc;
        if (nr >= 0 && nr < this.rows && nc >= 0 && nc < this.cols) {
          if (this.grid[nr][nc].isMine) {
            count++;
          }
        }
      }
    }
    return count;
  }

  startTimer() {
    this.timerInterval = setInterval(() => {
      this.timer = Math.min(this.timer + 1, 999);
      this.timerDisplay.textContent = String(this.timer).padStart(3, '0');
    }, 1000);
  }

  leftClickCell(r, c) {
    if (this.gameOver) return;
    const cell = this.grid[r][c];

    if (cell.isRevealed || cell.isFlagged) return;

    // Start timer on first reveal click
    if (!this.timerInterval) {
      this.startTimer();
    }

    // Restore standard smiley face
    this.smileyBtn.textContent = '🙂';

    if (cell.isMine) {
      this.triggerGameOver(cell);
      return;
    }

    // Recursive Sweeper logic
    this.revealCell(r, c);
    this.checkWinState();
  }

  rightClickCell(r, c) {
    if (this.gameOver) return;
    const cell = this.grid[r][c];

    if (cell.isRevealed) return;

    if (cell.isFlagged) {
      cell.isFlagged = false;
      cell.element.classList.remove('flagged');
      cell.element.textContent = '';
      this.minesRemaining++;
    } else {
      cell.isFlagged = true;
      cell.element.classList.add('flagged');
      cell.element.textContent = '🚩';
      this.minesRemaining--;
    }
    this.mineCounter.textContent = String(Math.max(0, this.minesRemaining)).padStart(3, '0');
  }

  revealCell(r, c) {
    const cell = this.grid[r][c];
    if (cell.isRevealed || cell.isFlagged) return;

    cell.isRevealed = true;
    this.revealedCount++;
    
    cell.element.classList.add('revealed');

    if (cell.neighborMines > 0) {
      cell.element.textContent = cell.neighborMines;
      cell.element.classList.add(`num-${cell.neighborMines}`);
    } else {
      // Empty cell: recursively open surrounding neighbors
      for (let dr = -1; dr <= 1; dr++) {
        for (let dc = -1; dc <= 1; dc++) {
          const nr = r + dr;
          const nc = c + dc;
          if (nr >= 0 && nr < this.rows && nc >= 0 && nc < this.cols) {
            this.revealCell(nr, nc);
          }
        }
      }
    }
  }

  checkWinState() {
    // Win if all non-mine cells are revealed
    const totalCells = this.rows * this.cols;
    if (this.revealedCount === totalCells - this.minesNum) {
      this.gameOver = true;
      clearInterval(this.timerInterval);
      this.smileyBtn.textContent = '😎'; // Cool face for winning!
      
      // Auto flag remaining mines
      for (let r = 0; r < this.rows; r++) {
        for (let c = 0; c < this.cols; c++) {
          if (this.grid[r][c].isMine && !this.grid[r][c].isFlagged) {
            this.grid[r][c].isFlagged = true;
            this.grid[r][c].element.textContent = '🚩';
          }
        }
      }
      this.mineCounter.textContent = '000';
      if (window.playSystemSound) window.playSystemSound('victory');
    }
  }

  triggerGameOver(clickedMineCell) {
    this.gameOver = true;
    clearInterval(this.timerInterval);
    this.smileyBtn.textContent = '😵'; // Dead face for game over
    
    if (window.playSystemSound) window.playSystemSound('error');

    // Highlight all mines on board
    for (let r = 0; r < this.rows; r++) {
      for (let c = 0; c < this.cols; c++) {
        const cell = this.grid[r][c];
        if (cell.isMine) {
          cell.element.classList.add('revealed', 'mine');
          cell.element.textContent = '💣';
        } else if (cell.isFlagged) {
          // Cross off incorrect flag choices
          cell.element.textContent = '❌';
        }
      }
    }
    
    // Highlight specifically clicked trigger mine
    clickedMineCell.element.style.backgroundColor = '#ff0000';
  }
}

window.RetroMinesweeper = RetroMinesweeper;
