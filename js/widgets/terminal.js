/**
 * MS-DOS Command Prompt / Terminal Widget Logic
 */

class RetroTerminal {
  constructor(container) {
    this.container = container;
    this.history = container.querySelector('.terminal-history');
    this.input = container.querySelector('.terminal-input-box');
    this.historyArray = [];
    this.historyIndex = -1;
    this.matrixInterval = null;
    this.isMatrixActive = false;

    this.init();
  }

  init() {
    // Focus terminal input
    this.input.focus();
    
    // Clicking anywhere in the terminal redirects focus to the input
    this.container.addEventListener('click', () => {
      if (!this.isMatrixActive) {
        this.input.focus();
      } else {
        this.stopMatrix();
      }
    });

    // Handle keypress
    this.input.addEventListener('keydown', (e) => this.handleKeyDown(e));

    // Print welcome prompt
    this.printLine("Microsoft(R) Windows 95 DOS Shell");
    this.printLine("(C)Copyright Microsoft Corp 1981-1995.");
    this.printLine("");
    this.printLine("Type 'help' to see list of available commands.");
    this.printLine("");
  }

  printLine(text, className = '') {
    const line = document.createElement('div');
    line.className = `terminal-line ${className}`;
    line.textContent = text;
    this.history.appendChild(line);
    this.history.scrollTop = this.history.scrollHeight;
  }

  printHTML(html, className = '') {
    const line = document.createElement('div');
    line.className = `terminal-line ${className}`;
    line.innerHTML = html;
    this.history.appendChild(line);
    this.history.scrollTop = this.history.scrollHeight;
  }

  handleKeyDown(e) {
    if (e.key === 'Enter') {
      const fullCmd = this.input.value.trim();
      const tokens = fullCmd.split(' ');
      const cmd = tokens[0].toLowerCase();
      const arg = tokens.slice(1).join(' ');

      // Print prompt and command text
      this.printLine(`C:\\WINDOWS>${fullCmd}`);

      if (fullCmd !== '') {
        this.historyArray.push(fullCmd);
        this.historyIndex = this.historyArray.length;
      }

      this.input.value = '';

      if (cmd !== '') {
        this.executeCommand(cmd, arg);
      }
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (this.historyIndex > 0) {
        this.historyIndex--;
        this.input.value = this.historyArray[this.historyIndex];
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (this.historyIndex < this.historyArray.length - 1) {
        this.historyIndex++;
        this.input.value = this.historyArray[this.historyIndex];
      } else {
        this.historyIndex = this.historyArray.length;
        this.input.value = '';
      }
    }
  }

  executeCommand(cmd, arg) {
    if (this.isMatrixActive) {
      this.stopMatrix();
      return;
    }

    switch (cmd) {
      case 'help':
        this.printLine("Available commands:", "command-output");
        this.printLine("  help         - Display this help information");
        this.printLine("  dir          - List files in current directory");
        this.printLine("  cat [file]   - Display the content of a text file");
        this.printLine("  clear        - Clear the screen buffer");
        this.printLine("  ver          - Print Windows and OS version");
        this.printLine("  about        - Short biography of the developer");
        this.printLine("  winamp       - Start Winamp media player program");
        this.printLine("  mines        - Launch Minesweeper game");
        this.printLine("  paint        - Open MS Paint Drawing editor");
        this.printLine("  matrix       - Enter the Matrix simulation");
        this.printLine("  bsod         - Trigger a fatal system error (BSOD)");
        this.printLine("  shutdown     - Exit and shutdown computer desktop");
        break;

      case 'dir':
        this.printLine(" Volume in drive C has no label.", "command-output");
        this.printLine(" Directory of C:\\PORTFOLIO", "command-output");
        this.printLine("");
        this.printLine("06-03-2026  12:00 PM    <DIR>          .", "command-output");
        this.printLine("06-03-2026  12:00 PM    <DIR>          ..", "command-output");
        
        // List files mapping to data folders
        const files = [
          "HERO.TXT", "ABOUT.TXT", "SKILLS.TXT", "PROJECTS.TXT", 
          "HACKATHON.TXT", "EDUCATION.TXT", "ACHIEVE.TXT", "CONTACT.TXT"
        ];
        
        files.forEach(f => {
          this.printLine(`06-03-2026  12:00 PM             1,024 ${f}`, "command-output");
        });

        this.printLine("06-03-2026  12:00 PM         2,048,000 MINES.EXE", "command-output");
        this.printLine("06-03-2026  12:00 PM         3,145,000 PAINT.EXE", "command-output");
        this.printLine("06-03-2026  12:00 PM         4,500,000 WINAMP.EXE", "command-output");
        this.printLine(`              11 File(s)      8,192,000 bytes`, "command-output");
        this.printLine(`               2 Dir(s)      64,321,536 bytes free`, "command-output");
        break;

      case 'cat':
        if (!arg) {
          this.printLine("Usage: cat [filename]. Example: cat HERO.TXT", "error-output");
        } else {
          this.catFile(arg.toUpperCase());
        }
        break;

      case 'clear':
      case 'cls':
        this.history.innerHTML = '';
        break;

      case 'ver':
        this.printLine("Microsoft Windows 95 [Version 4.00.950]", "command-output");
        break;

      case 'about':
        this.printLine("Developer Profile:", "command-output");
        this.printLine("Name: CSE Dev Student");
        this.printLine("Role: Third-Year Computer Science and Engineering Student");
        this.printLine("Interests: Web Design, Retro GUIs, Low Level Architecture.");
        break;

      case 'winamp':
        this.printLine("Opening Winamp...", "command-output");
        if (window.launchWinamp) window.launchWinamp();
        break;

      case 'mines':
      case 'minesweeper':
        this.printLine("Launching Minesweeper...", "command-output");
        if (window.launchMinesweeper) window.launchMinesweeper();
        break;

      case 'paint':
        this.printLine("Opening MS Paint...", "command-output");
        if (window.launchPaint) window.launchPaint();
        break;

      case 'matrix':
        this.startMatrix();
        break;

      case 'bsod':
        if (window.triggerBSOD) window.triggerBSOD();
        break;

      case 'shutdown':
        if (window.triggerShutdown) window.triggerShutdown();
        break;

      default:
        this.printLine(`Bad command or file name: '${cmd}'`, "error-output");
    }
  }

  catFile(filename) {
    // Map text files to keys in data database
    const fileMap = {
      'HERO.TXT': () => `TAGLINE: ${PORTFOLIO_DATA.hero.tagline}\nDESCRIPTION: ${PORTFOLIO_DATA.hero.description}`,
      'ABOUT.TXT': () => `BIO:\n${PORTFOLIO_DATA.about.bio.replace(/<[^>]*>/g, '')}`,
      'SKILLS.TXT': () => {
        let out = "SKILLS LIST:\n";
        PORTFOLIO_DATA.skills.categories.forEach(cat => {
          out += `\n* ${cat.name}:\n`;
          cat.items.forEach(it => {
            out += `  - ${it.name} [${it.level}%]\n`;
          });
        });
        return out;
      },
      'PROJECTS.TXT': () => {
        let out = "PROJECTS WORKSHOWCASE:\n";
        PORTFOLIO_DATA.projects.forEach(p => {
          out += `\n[ ${p.title} ]\nTech: ${p.tech}\nDetails: ${p.description}\nLink: ${p.link}\n`;
        });
        return out;
      },
      'HACKATHON.TXT': () => {
        let out = "HACKATHONS:\n";
        PORTFOLIO_DATA.hackathons.forEach(h => {
          out += `\n* ${h}\n`;
        });
        return out;
      },
      'EDUCATION.TXT': () => {
        let out = "EDUCATION BACKGROUND:\n";
        PORTFOLIO_DATA.education.forEach(ed => {
          out += `\nDegree: ${ed.degree}\nInstitution: ${ed.institution}\nPeriod: ${ed.period}\nScore: ${ed.score || 'N/A'}\n`;
        });
        return out;
      },
      'ACHIEVE.TXT': () => {
        let out = "ACHIEVEMENTS:\n";
        PORTFOLIO_DATA.achievements.forEach(a => {
          out += `\n* ${a.title}: ${a.detail}\n`;
        });
        return out;
      },
      'CONTACT.TXT': () => {
        return `CONTACT INFORMATION:\nEmail: ${PORTFOLIO_DATA.contact.email}\nLinkedIn: ${PORTFOLIO_DATA.contact.linkedin}\nGitHub: ${PORTFOLIO_DATA.contact.github}`;
      }
    };

    if (fileMap[filename]) {
      this.printLine(fileMap[filename](), "command-output");
    } else if (filename === 'MINES.EXE' || filename === 'PAINT.EXE' || filename === 'WINAMP.EXE') {
      this.printLine(`Use the program name directly without .EXE (e.g. type 'mines') to launch this binary file.`, "error-output");
    } else {
      this.printLine(`File not found: '${filename}'`, "error-output");
    }
  }

  // --- Dynamic Green Code Rain Matrix Mode ---
  startMatrix() {
    this.isMatrixActive = true;
    this.history.innerHTML = '';
    this.input.disabled = true;
    this.container.querySelector('.terminal-input-line').style.display = 'none';

    // Renders random binary blocks simulating falling stream
    const cols = Math.floor(this.container.clientWidth / 12);
    
    this.matrixInterval = setInterval(() => {
      let stream = '';
      for (let i = 0; i < cols; i++) {
        // Generate random characters
        if (Math.random() > 0.8) {
          const chars = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ@#$%&*()";
          stream += chars[Math.floor(Math.random() * chars.length)] + " ";
        } else {
          stream += "  ";
        }
      }
      this.printLine(stream, "command-output");
      if (this.history.children.length > 50) {
        this.history.children[0].remove();
      }
    }, 80);

    // Prompt user on screen how to exit
    const exitTip = document.createElement('div');
    exitTip.id = 'matrix-exit-tip';
    exitTip.style.cssText = 'position:absolute;top:10px;right:20px;color:#00ff00;font-size:11px;background:#000;padding:2px 6px;border:1px solid #00ff00;z-index:99;';
    exitTip.textContent = "Click anywhere to exit Matrix";
    this.container.appendChild(exitTip);
  }

  stopMatrix() {
    if (!this.isMatrixActive) return;
    this.isMatrixActive = false;
    clearInterval(this.matrixInterval);
    
    const tip = this.container.querySelector('#matrix-exit-tip');
    if (tip) tip.remove();

    this.input.disabled = false;
    this.container.querySelector('.terminal-input-line').style.display = 'flex';
    this.printLine("");
    this.printLine("Matrix mode deactivated. Ready.");
    this.input.focus();
  }
}

window.RetroTerminal = RetroTerminal;
