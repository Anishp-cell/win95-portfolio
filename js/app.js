/**
 * Main application coordinator for the Windows 95 Retro Desktop.
 * Manages the bootloader sequence, desktop icon rendering, start menu hooks, sound systems, and content generation.
 */

document.addEventListener('DOMContentLoaded', () => {
  // Initialize system components
  initBootSequence();
  initSystemClock();
  initDesktopGrid();
  initStartMenuHooks();
  initContextMenu();
  setupAudioConsent();
});

// --- 1. Sound Synthesizer Engine (Web Audio API) ---
let isAudioEnabled = false;
let audioCtx = null;

function setupAudioConsent() {
  const modal = document.getElementById('audio-consent-modal');
  const yesBtn = document.getElementById('audio-consent-yes');
  const noBtn = document.getElementById('audio-consent-no');
  const closeBtn = document.getElementById('audio-consent-close');

  // Show permission prompt after splash boot sequence loads
  window.showAudioConsent = () => {
    modal.classList.remove('hidden');
  };

  const consent = (agree) => {
    isAudioEnabled = agree;
    modal.classList.add('hidden');
    
    if (agree) {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      audioCtx = new AudioContextClass();
    }
    
    // Launch Desktop
    const desktop = document.getElementById('desktop');
    desktop.classList.remove('hidden');
    
    // CRT Screen Phosphor Ignition Flicker effect
    const crtTimeline = gsap.timeline();
    crtTimeline.to(desktop, { opacity: 0.1, duration: 0.05 })
      .to(desktop, { opacity: 0.7, duration: 0.04 })
      .to(desktop, { opacity: 0.3, duration: 0.06 })
      .to(desktop, { opacity: 1, duration: 0.08 })
      .to(desktop, { filter: "brightness(2) contrast(1.3)", duration: 0.06 })
      .to(desktop, { filter: "brightness(1) contrast(1)", duration: 0.2 });
    
    // Play Windows 95 Startup Chime!
    if (isAudioEnabled) {
      playSystemSound('startup');
    }
    
    // Spawn Clippy assistant helper
    setTimeout(() => {
      showClippySpeech("Welcome! Double-click any folder icon to explore my CSE portfolio. You can also run games and apps from the Start Menu!");
    }, 2000);

    // Initialize desktop grid program shortcuts
    initProgramShortcuts();

    // Initialize active desktop widgets
    initActiveDesktopWidgets();

    // Instantiate Neko cursor pet
    if (window.NekoPet) {
      new window.NekoPet(desktop);
    }

    // Auto-launch Winamp on startup
    if (window.launchWinamp) {
      window.launchWinamp(window.innerWidth - 240, 30);
    }
  };

  yesBtn.addEventListener('click', () => consent(true));
  noBtn.addEventListener('click', () => consent(false));
  closeBtn.addEventListener('click', () => consent(false));
}

function playSystemSound(type) {
  if (!isAudioEnabled || !audioCtx) return;

  if (audioCtx.state === 'suspended') {
    audioCtx.resume();
  }

  const time = audioCtx.currentTime;

  try {
    switch (type) {
      case 'startup':
        // Synthesizing the lush, deep Windows 95 startup sound
        // Uses detuned oscillators playing a warm major chord pad with slow release
        const rootFreqs = [130.81, 164.81, 196.00, 261.63, 329.63, 392.00, 523.25]; // C major chord stack
        
        rootFreqs.forEach((freq, idx) => {
          const osc1 = audioCtx.createOscillator();
          const osc2 = audioCtx.createOscillator();
          const gainNode = audioCtx.createGain();
          
          osc1.type = 'sine';
          osc2.type = 'triangle';
          
          // Detune slightly for chorusing density
          osc1.frequency.setValueAtTime(freq - 0.5, time);
          osc2.frequency.setValueAtTime(freq + 0.5, time);
          
          // Volume envelope: slow fade-in, long release
          gainNode.gain.setValueAtTime(0, time);
          gainNode.gain.linearRampToValueAtTime(0.04 / rootFreqs.length, time + 1.2);
          gainNode.gain.setValueAtTime(0.04 / rootFreqs.length, time + 2.5);
          gainNode.gain.exponentialRampToValueAtTime(0.0001, time + 5.0);
          
          osc1.connect(gainNode);
          osc2.connect(gainNode);
          gainNode.connect(audioCtx.destination);
          
          osc1.start(time);
          osc2.start(time);
          
          osc1.stop(time + 5.2);
          osc2.stop(time + 5.2);
        });
        break;

      case 'error':
        // Standard double beep chord sound (chord.wav style)
        const o1 = audioCtx.createOscillator();
        const o2 = audioCtx.createOscillator();
        const g = audioCtx.createGain();
        
        o1.type = 'square';
        o2.type = 'square';
        o1.frequency.setValueAtTime(150, time);
        o2.frequency.setValueAtTime(152, time);
        
        g.gain.setValueAtTime(0.08, time);
        g.gain.exponentialRampToValueAtTime(0.0001, time + 0.25);
        
        o1.connect(g);
        o2.connect(g);
        g.connect(audioCtx.destination);
        
        o1.start(time);
        o2.start(time);
        o1.stop(time + 0.26);
        o2.stop(time + 0.26);
        break;

      case 'click':
        // Quick subtle interface click/pop
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        
        osc.type = 'sine';
        osc.frequency.setValueAtTime(800, time);
        osc.frequency.exponentialRampToValueAtTime(200, time + 0.04);
        
        gain.gain.setValueAtTime(0.02, time);
        gain.gain.exponentialRampToValueAtTime(0.0001, time + 0.04);
        
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        
        osc.start(time);
        osc.stop(time + 0.05);
        break;

      case 'min':
        // Downward sweep tone
        const osM = audioCtx.createOscillator();
        const gM = audioCtx.createGain();
        osM.type = 'sine';
        osM.frequency.setValueAtTime(400, time);
        osM.frequency.exponentialRampToValueAtTime(150, time + 0.15);
        
        gM.gain.setValueAtTime(0.03, time);
        gM.gain.exponentialRampToValueAtTime(0.0001, time + 0.15);
        
        osM.connect(gM);
        gM.connect(audioCtx.destination);
        osM.start(time);
        osM.stop(time + 0.16);
        break;

      case 'close':
        // Upward/downward quick retro chime
        const osC = audioCtx.createOscillator();
        const gC = audioCtx.createGain();
        osC.type = 'triangle';
        osC.frequency.setValueAtTime(300, time);
        osC.frequency.setValueAtTime(450, time + 0.08);
        osC.frequency.exponentialRampToValueAtTime(200, time + 0.2);
        
        gC.gain.setValueAtTime(0.04, time);
        gC.gain.exponentialRampToValueAtTime(0.0001, time + 0.22);
        
        osC.connect(gC);
        gC.connect(audioCtx.destination);
        osC.start(time);
        osC.stop(time + 0.23);
        break;

      case 'victory':
        // Chiptune level completed fan-fare arpeggio
        const tempo = 0.08;
        const notes = [261.63, 329.63, 392.00, 523.25, 392.00, 523.25, 659.25];
        
        notes.forEach((freq, idx) => {
          const osc = audioCtx.createOscillator();
          const gain = audioCtx.createGain();
          
          osc.type = 'square';
          osc.frequency.setValueAtTime(freq, time + idx * tempo);
          
          gain.gain.setValueAtTime(0, time);
          gain.gain.setValueAtTime(0.03, time + idx * tempo);
          gain.gain.exponentialRampToValueAtTime(0.0001, time + idx * tempo + 0.18);
          
          osc.connect(gain);
          gain.connect(audioCtx.destination);
          
          osc.start(time + idx * tempo);
          osc.stop(time + idx * tempo + 0.2);
        });
        break;
    }
  } catch (err) {
    console.error("Audio Context playback error:", err);
  }
}

window.playSystemSound = playSystemSound;

// --- 2. Startup Boot Sequence ---
function initBootSequence() {
  const bootScreen = document.getElementById('boot-screen');
  
  // Hide boot text, show boot logo, then prompt permission
  setTimeout(() => {
    // Reveal Splash Screen
    const splash = bootScreen.querySelector('.boot-splash');
    if (splash) splash.style.opacity = '1';
  }, 1600);

  setTimeout(() => {
    // Hide boot screen completely
    bootScreen.remove();
    // Launch Audio Permission
    window.showAudioConsent();
  }, 3800);
}

// --- 3. Digital Clock Tray Update ---
function initSystemClock() {
  const clockEl = document.getElementById('system-clock');
  
  const updateClock = () => {
    const now = new Date();
    let hours = now.getHours();
    const minutes = String(now.getMinutes()).padStart(2, '0');
    const ampm = hours >= 12 ? 'PM' : 'AM';
    
    hours = hours % 12;
    hours = hours ? hours : 12; // 0 should map to 12
    
    clockEl.textContent = `${hours}:${minutes} ${ampm}`;
  };

  updateClock();
  setInterval(updateClock, 1000);
}

// --- 4. Desktop Icon Grid Renderer ---
const FOLDER_SECTIONS = [
  { id: 'hero', name: 'Hero', icon: '💻' },
  { id: 'about', name: 'About Me', icon: '👤' },
  { id: 'skills', name: 'Skills', icon: '📊' },
  { id: 'projects', name: 'Projects', icon: '🗂️' },
  { id: 'hackathons', name: 'Hackathons', icon: '🏆' },
  { id: 'education', name: 'Education', icon: '🎓' },
  { id: 'achievements', name: 'Achievements', icon: '🏅' },
  { id: 'contact', name: 'Contact', icon: '☎️' }
];

function initDesktopGrid() {
  const grid = document.getElementById('desktop-grid');
  grid.innerHTML = '';

  FOLDER_SECTIONS.forEach((sec) => {
    const iconEl = document.createElement('div');
    iconEl.className = 'desktop-icon';
    iconEl.dataset.section = sec.id;
    iconEl.innerHTML = `
      <div class="icon-img-wrapper">
        <span style="font-size:32px;">${sec.icon}</span>
      </div>
      <div class="icon-label">${sec.name}</div>
    `;

    // Click Selection Events
    iconEl.addEventListener('click', (e) => {
      e.stopPropagation();
      playSystemSound('click');
      deselectAllIcons();
      iconEl.classList.add('selected');
    });

    // Double Click Launcher
    iconEl.addEventListener('dblclick', (e) => {
      e.stopPropagation();
      deselectAllIcons();
      openSectionWindow(sec.id);
    });

    // Mobile double-tap support
    let lastTap = 0;
    iconEl.addEventListener('touchstart', (e) => {
      const currentTime = new Date().getTime();
      const tapLength = currentTime - lastTap;
      
      playSystemSound('click');
      deselectAllIcons();
      iconEl.classList.add('selected');
      
      if (tapLength < 300 && tapLength > 0) {
        e.preventDefault();
        deselectAllIcons();
        openSectionWindow(sec.id);
      }
      lastTap = currentTime;
    });

    // --- GSAP Hover Wobble / Bouncing Alive ---
    iconEl.addEventListener('mouseenter', () => {
      gsap.killTweensOf(iconEl);
      const tl = gsap.timeline();
      tl.to(iconEl, { scale: 1.1, duration: 0.15, ease: "power1.out" })
        .to(iconEl, { rotation: 6, duration: 0.08, yoyo: true, repeat: 3, ease: "power1.inOut" }, 0)
        .to(iconEl, { rotation: 0, duration: 0.08, ease: "power1.out" });
    });

    iconEl.addEventListener('mouseleave', () => {
      gsap.killTweensOf(iconEl);
      gsap.to(iconEl, { scale: 1, rotation: 0, duration: 0.2, ease: "power2.out" });
    });

    grid.appendChild(iconEl);
  });

  // Clicking on desktop empty screen deselects icons and closes Start Menu
  document.addEventListener('click', () => {
    deselectAllIcons();
    document.getElementById('start-menu').classList.add('hidden');
    hideAllSubmenus();
  });
}

function deselectAllIcons() {
  document.querySelectorAll('.desktop-icon').forEach(icon => {
    icon.classList.remove('selected');
  });
}

function initProgramShortcuts() {
  const grid = document.getElementById('shortcuts-grid');
  if (!grid) return;
  grid.innerHTML = '';

  const programs = [
    { id: 'minesweeper', name: 'Minesweeper', icon: '💣', action: launchMinesweeper },
    { id: 'paint', name: 'MS Paint', icon: '🎨', action: launchPaint },
    { id: 'terminal', name: 'MS-DOS Prompt', icon: '💻', action: launchTerminal },
    { id: 'winamp', name: 'Winamp', icon: '📻', action: () => launchWinamp() }
  ];

  programs.forEach(prog => {
    const iconEl = document.createElement('div');
    iconEl.className = 'desktop-icon';
    iconEl.dataset.prog = prog.id;
    iconEl.innerHTML = `
      <div class="icon-img-wrapper" style="position:relative;">
        <span style="font-size:32px;">${prog.icon}</span>
        <div class="shortcut-arrow-overlay">⮤</div>
      </div>
      <div class="icon-label">${prog.name}</div>
    `;

    iconEl.addEventListener('click', (e) => {
      e.stopPropagation();
      playSystemSound('click');
      deselectAllIcons();
      iconEl.classList.add('selected');
    });

    iconEl.addEventListener('dblclick', (e) => {
      e.stopPropagation();
      deselectAllIcons();
      prog.action();
    });

    grid.appendChild(iconEl);
  });
}

function initActiveDesktopWidgets() {
  const dateEl = document.getElementById('widget-date');
  const timeEl = document.getElementById('widget-time');
  const cpuTrack = document.getElementById('cpu-track');
  const cpuPct = document.getElementById('cpu-pct');
  const ramTrack = document.getElementById('ram-track');
  const ramPct = document.getElementById('ram-pct');

  // 1. Clock & Date Update
  const updateWidgetsClock = () => {
    const now = new Date();
    const days = ['SUNDAY', 'MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY', 'SATURDAY'];
    const months = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];
    
    // Ensure accurate month translation
    const monthIndex = now.getMonth();
    const monthName = months[monthIndex] || months[5]; // Default to JUN if indexing issues
    const dayName = days[now.getDay()];
    const dateNum = String(now.getDate()).padStart(2, '0');
    
    if (dateEl) {
      dateEl.textContent = `${dayName}, ${monthName} ${dateNum}`;
    }

    let hours = now.getHours();
    const minutes = String(now.getMinutes()).padStart(2, '0');
    const ampm = hours >= 12 ? 'PM' : 'AM';
    hours = hours % 12;
    hours = hours ? hours : 12;
    if (timeEl) {
      timeEl.textContent = `${hours}:${minutes} ${ampm}`;
    }
  };

  updateWidgetsClock();
  setInterval(updateWidgetsClock, 1000);

  // 2. Resource Monitor Ticks
  const drawProgressTrack = (trackEl, pct) => {
    if (!trackEl) return;
    trackEl.innerHTML = '';
    // Number of chunks to draw based on pct
    const maxChunks = 15;
    const activeChunks = Math.round((pct / 100) * maxChunks);
    for (let i = 0; i < activeChunks; i++) {
      const chunk = document.createElement('div');
      chunk.className = 'progress-chunk';
      trackEl.appendChild(chunk);
    }
  };

  let cpuValue = 24;
  let ramValue = 42;

  const updateResources = () => {
    // Random fluctuation
    cpuValue = Math.max(10, Math.min(95, Math.round(cpuValue + (Math.random() * 20 - 10))));
    ramValue = Math.max(30, Math.min(85, Math.round(ramValue + (Math.random() * 6 - 3))));

    if (cpuPct) cpuPct.textContent = `${cpuValue}%`;
    if (ramPct) ramPct.textContent = `${ramValue}%`;

    drawProgressTrack(cpuTrack, cpuValue);
    drawProgressTrack(ramTrack, ramValue);
  };

  updateResources();
  setInterval(updateResources, 1500);
}

// --- 5. Start Menu Event Handlers ---
function initStartMenuHooks() {
  const startBtn = document.getElementById('start-btn');
  const startMenu = document.getElementById('start-menu');

  // Toggle Start Menu open
  startBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    playSystemSound('click');
    startMenu.classList.toggle('hidden');
    hideAllSubmenus();
  });

  // Program / Submenu hovering clicks
  setupStartMenuSubmenu('menu-programs', 'programs-submenu');
  setupStartMenuSubmenu('menu-documents', 'documents-submenu');

  // Programs launching triggers
  document.getElementById('prog-minesweeper').addEventListener('click', () => {
    launchMinesweeper();
    startMenu.classList.add('hidden');
  });
  document.getElementById('prog-paint').addEventListener('click', () => {
    launchPaint();
    startMenu.classList.add('hidden');
  });
  document.getElementById('prog-terminal').addEventListener('click', () => {
    launchTerminal();
    startMenu.classList.add('hidden');
  });
  document.getElementById('prog-winamp').addEventListener('click', () => {
    launchWinamp();
    startMenu.classList.add('hidden');
  });

  // Start Menu Documents list shortcut rendering
  const docSub = document.getElementById('documents-submenu');
  docSub.innerHTML = '';
  FOLDER_SECTIONS.forEach(sec => {
    const item = document.createElement('div');
    item.className = 'menu-item';
    item.innerHTML = `
      <span class="icon">${sec.icon}</span>
      <span>${sec.name} folder</span>
    `;
    item.addEventListener('click', () => {
      openSectionWindow(sec.id);
      startMenu.classList.add('hidden');
    });
    docSub.appendChild(item);
  });

  // Run dialog
  document.getElementById('menu-run').addEventListener('click', () => {
    launchTerminal();
    startMenu.classList.add('hidden');
  });

  // Help wizard launch
  document.getElementById('menu-clippy-help').addEventListener('click', () => {
    startMenu.classList.add('hidden');
    triggerClippyHelp();
  });

  // Settings: Desktop background
  document.getElementById('menu-desktop-properties').addEventListener('click', () => {
    startMenu.classList.add('hidden');
    openDisplayProperties();
  });

  // Shut Down link trigger
  document.getElementById('menu-shutdown').addEventListener('click', () => {
    startMenu.classList.add('hidden');
    triggerShutdown();
  });
}

function setupStartMenuSubmenu(itemId, subId) {
  const item = document.getElementById(itemId);
  const submenu = document.getElementById(subId);

  item.addEventListener('mouseenter', () => {
    // Hide other open submenus first
    hideAllSubmenus();
    submenu.classList.remove('hidden');
  });

  // Click handler for mobile touch devices
  item.addEventListener('click', (e) => {
    e.stopPropagation();
    const wasHidden = submenu.classList.contains('hidden');
    hideAllSubmenus();
    if (wasHidden) {
      submenu.classList.remove('hidden');
    }
  });
}

function hideAllSubmenus() {
  document.querySelectorAll('.submenu').forEach(sub => {
    sub.classList.add('hidden');
  });
}

// --- 6. Right-Click Context Menu ---
function initContextMenu() {
  const desktop = document.getElementById('desktop');
  const contextMenu = document.getElementById('desktop-context-menu');

  desktop.addEventListener('contextmenu', (e) => {
    // Only trigger when clicking directly on desktop workspace, not inside windows
    if (e.target.id === 'desktop' || e.target.id === 'desktop-grid') {
      e.preventDefault();
      contextMenu.style.left = `${e.clientX}px`;
      contextMenu.style.top = `${e.clientY}px`;
      contextMenu.classList.remove('hidden');
    }
  });

  document.addEventListener('click', () => {
    contextMenu.classList.add('hidden');
  });

  document.getElementById('menu-properties').addEventListener('click', () => {
    openDisplayProperties();
  });

  document.getElementById('menu-arrange-icons').addEventListener('click', () => {
    playSystemSound('click');
    showClippySpeech("Arranging grid icons... Clean and tidy!");
  });
}

// --- 7. Window Content Rendering Engine ---
function openSectionWindow(sectionId) {
  const sec = FOLDER_SECTIONS.find(s => s.id === sectionId);
  if (!sec) return;

  const contentHTML = generateWindowContent(sectionId);
  
  new window.Win95Window(sectionId, sec.name, contentHTML, {
    icon: sec.icon,
    width: sectionId === 'skills' ? 360 : 460,
    height: 330,
    resizable: true
  });

  // Bind custom interactive events after contents append
  bindWindowSpecificEvents(sectionId);
}

function generateWindowContent(id) {
  switch (id) {
    case 'hero':
      const h = PORTFOLIO_DATA.hero;
      return `
        <div class="retro-content-box">
          <div style="text-align:center;margin-bottom:12px;">
            <span style="font-size:42px;">💻</span>
            <h3 style="margin-top:6px;">${h.title}</h3>
            <p style="color:var(--win-blue-dark);font-weight:bold;">${h.subtitle}</p>
          </div>
          <fieldset class="border-outset" style="padding:10px;margin-bottom:10px;background:#c0c0c0;">
            <legend style="padding:0 6px;font-weight:bold;background:#c0c0c0;">System Properties</legend>
            <p><strong>OS:</strong> ${h.systemInfo.OS}</p>
            <p><strong>CPU:</strong> ${h.systemInfo.Processor}</p>
            <p><strong>RAM:</strong> ${h.systemInfo.RAM}</p>
            <p><strong>System:</strong> ${h.systemInfo.SystemType}</p>
          </fieldset>
          <div class="border-inset" style="padding:10px;background:#fff;margin-bottom:12px;">
            <p><strong>Tagline:</strong> ${h.tagline}</p>
            <p style="margin-top:6px;line-height:16px;">${h.description}</p>
          </div>
          <div style="display:flex;justify-content:center;gap:12px;">
            <button id="hero-view-projects" class="win95-btn default-btn" style="min-width:110px;">View Projects</button>
            <button id="hero-download-resume" class="win95-btn" style="min-width:120px;">Download Resume</button>
          </div>
        </div>
      `;

    case 'about':
      const a = PORTFOLIO_DATA.about;
      return `
        <div class="retro-content-box" style="display:flex;flex-direction:column;gap:12px;overflow-y:auto;">
          <div style="display:flex;gap:15px;align-items:center;">
            ${a.profilePic}
            <div>
              <h3>CSE Student Developer</h3>
              <p style="font-style:italic;">Windows 95 Environment Enthusiast</p>
            </div>
          </div>
          <div class="border-inset" style="padding:10px;background:#fff;line-height:18px;overflow-y:auto;flex-grow:1;">
            ${a.bio}
          </div>
        </div>
      `;

    case 'skills':
      const s = PORTFOLIO_DATA.skills;
      let categoriesHTML = '';
      s.categories.forEach(cat => {
        let itemsHTML = '';
        cat.items.forEach(it => {
          // Render progress level chunks
          const numChunks = Math.floor(it.level / 10);
          let chunks = '';
          for (let i = 0; i < numChunks; i++) {
            chunks += `<div class="progress-chunk"></div>`;
          }
          itemsHTML += `
            <div class="progress-bar-container">
              <span class="progress-label">${it.name}</span>
              <div class="progress-track">${chunks}</div>
              <span class="progress-percentage">${it.level}%</span>
            </div>
          `;
        });
        categoriesHTML += `
          <fieldset class="border-outset" style="padding:10px;margin-bottom:12px;background:#c0c0c0;">
            <legend style="padding:0 6px;font-weight:bold;background:#c0c0c0;">${cat.name}</legend>
            ${itemsHTML}
          </fieldset>
        `;
      });
      return `
        <div class="retro-content-box" style="overflow-y:auto;background:var(--win-grey);">
          ${categoriesHTML}
        </div>
      `;

    case 'projects':
      let projectsHTML = '';
      PORTFOLIO_DATA.projects.forEach((p, idx) => {
        projectsHTML += `
          <div class="explorer-item" data-project-idx="${idx}">
            <div class="explorer-item-icon">📁</div>
            <div class="explorer-item-label">${p.title}</div>
          </div>
        `;
      });
      return `
        <div class="window-menu-bar">
          <div class="window-menu-item">File</div>
          <div class="window-menu-item">Edit</div>
          <div class="window-menu-item">View</div>
          <div class="window-menu-item">Help</div>
        </div>
        <div class="retro-content-box" style="padding:0;background:#fff;">
          <div style="background:#efefef;padding:4px 8px;border-bottom:1px solid #808080;font-size:11px;">
            Address: C:\\PORTFOLIO\\PROJECTS
          </div>
          <div class="explorer-grid">
            ${projectsHTML}
          </div>
        </div>
      `;

    case 'hackathons':
      let hackHTML = '<ul>';
      PORTFOLIO_DATA.hackathons.forEach(h => {
        hackHTML += `
          <li style="margin-left:15px;margin-bottom:8px;line-height:16px;">
            ${h}
          </li>
        `;
      });
      hackHTML += '</ul>';
      return `
        <div class="retro-content-box" style="overflow-y:auto;background:#fff;">
          ${hackHTML}
        </div>
      `;


    case 'education':
      let eduHTML = '';
      PORTFOLIO_DATA.education.forEach(ed => {
        eduHTML += `
          <div class="border-inset" style="padding:10px;margin-bottom:10px;background:#fff;line-height:18px;">
            <h4 style="color:var(--win-blue-dark);">${ed.degree}</h4>
            <p><strong>Institution:</strong> ${ed.institution}</p>
            <p><strong>Period / Duration:</strong> ${ed.period}</p>
            ${ed.score ? `<p style="font-weight:bold;color:green;"><strong>Score:</strong> ${ed.score}</p>` : ''}
          </div>
        `;
      });
      return `
        <div class="retro-content-box" style="overflow-y:auto;background:var(--win-grey);">
          ${eduHTML}
        </div>
      `;


        case 'achievements':
      let achHTML = '<ul>';
      PORTFOLIO_DATA.achievements.forEach(a => {
        achHTML += `
          <li style="margin-left:15px;margin-bottom:8px;line-height:16px;color:var(--win-black);font-size:11px;">
            <strong>${a.title}:</strong> ${a.detail}
          </li>
        `;
      });
      achHTML += '</ul>';
      return `
        <div class="retro-content-box" style="overflow-y:auto;background:#fff;">
          ${achHTML}
        </div>
      `;


    case 'contact':
      const ct = PORTFOLIO_DATA.contact;
      return `
        <div class="retro-content-box" style="background:var(--win-grey);display:flex;flex-direction:column;justify-content:space-between;height:100%;">
          <!-- Wizard Step 1: Intro -->
          <div id="wizard-step-1" class="wizard-step" style="display:flex;flex-direction:column;gap:10px;">
            <h3>${ct.title}</h3>
            <p style="line-height:16px;">${ct.description}</p>
            <fieldset class="border-outset" style="padding:10px;background:#c0c0c0;">
              <legend style="padding:0 6px;font-weight:bold;background:#c0c0c0;">Connections Details</legend>
              <p>Email: <a href="mailto:${ct.email}" style="text-decoration:underline;">${ct.email}</a></p>
              <p>LinkedIn: <a href="${ct.linkedin}" target="_blank" style="text-decoration:underline;">LinkedIn Profile</a></p>
              <p>GitHub: <a href="${ct.github}" target="_blank" style="text-decoration:underline;">GitHub Profile</a></p>
            </fieldset>
          </div>
          
          <!-- Wizard Step 2: Form Input -->
          <div id="wizard-step-2" class="wizard-step hidden" style="display:flex;flex-direction:column;gap:8px;">
            <h3>Submit Connection Request</h3>
            <div style="display:flex;flex-direction:column;gap:4px;">
              <label for="wizard-name" style="font-size:11px;">Your Name:</label>
              <input type="text" id="wizard-name" class="win95-input">
            </div>
            <div style="display:flex;flex-direction:column;gap:4px;">
              <label for="wizard-email" style="font-size:11px;">Your Email:</label>
              <input type="email" id="wizard-email" class="win95-input">
            </div>
            <div style="display:flex;flex-direction:column;gap:4px;">
              <label for="wizard-msg" style="font-size:11px;">Message:</label>
              <textarea id="wizard-msg" class="win95-textarea" rows="3" style="resize:none;"></textarea>
            </div>
          </div>
          
          <!-- Wizard Step 3: Complete -->
          <div id="wizard-step-3" class="wizard-step hidden" style="text-align:center;padding:20px 0;">
            <span style="font-size:42px;">📶</span>
            <h3 style="margin-top:10px;color:green;">Connection Succeeded!</h3>
            <p style="margin-top:6px;font-size:12px;">Your message has been queued for transmission. Thank you for connecting!</p>
          </div>

          <!-- Wizard Footer Controls -->
          <div style="display:flex;justify-content:flex-end;gap:6px;margin-top:15px;border-top:1px solid #808080;padding-top:10px;">
            <button id="wizard-back" class="win95-btn" disabled>Back</button>
            <button id="wizard-next" class="win95-btn default-btn">Next &gt;</button>
            <button id="wizard-cancel" class="win95-btn">Cancel</button>
          </div>
        </div>
      `;
  }
  return '';
}

function bindWindowSpecificEvents(id) {
  const win = document.getElementById(`window-${id}`);
  if (!win) return;

  if (id === 'hero') {
    win.querySelector('#hero-view-projects').addEventListener('click', () => {
      openSectionWindow('projects');
    });
    win.querySelector('#hero-download-resume').addEventListener('click', () => {
      playSystemSound('click');
      
      // Trigger actual download of Anish_Pathak_Resume.pdf
      const link = document.createElement('a');
      link.href = 'Anish_Pathak_Resume.pdf';
      link.download = 'Anish_Pathak_Resume.pdf';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      
      showClippySpeech("Downloading Anish Pathak's Resume... Transfer Complete!");
    });
  }

  if (id === 'projects') {
    // Project files clicks
    win.querySelectorAll('.explorer-item[data-project-idx]').forEach(item => {
      item.addEventListener('click', (e) => {
        e.stopPropagation();
        playSystemSound('click');
        const idx = parseInt(item.getAttribute('data-project-idx'));
        const proj = PORTFOLIO_DATA.projects[idx];
        
        // Open Notepad-like display details sub-window
        const noteHTML = `
          <div class="retro-content-box" style="background:#fff;display:flex;flex-direction:column;height:100%;">
            <textarea readonly class="win95-textarea" style="flex-grow:1;width:100%;height:100%;font-family:var(--win-font-mono);resize:none;border:none;box-shadow:none;padding:5px;">
TITLE: ${proj.title}
TECH STACK: ${proj.tech}
---------------------------------
DESCRIPTION:
${proj.description}

DETAILS:
${proj.details}
            </textarea>
            <div style="margin-top:8px;display:flex;justify-content:flex-end;gap:6px;">
              <a href="${proj.link}" target="_blank" class="win95-btn default-btn" style="text-decoration:none;">View Source (GitHub)</a>
              <button class="win95-btn close-proj-note">Close</button>
            </div>
          </div>
        `;
        
        const noteWin = new window.Win95Window(`proj-note-${idx}`, `${proj.title} - Notepad`, noteHTML, {
          icon: '📝',
          width: 380,
          height: 280
        });

        const nNode = document.getElementById(`window-proj-note-${idx}`);
        if (nNode) {
          nNode.querySelector('.close-proj-note').addEventListener('click', () => {
            noteWin.close();
          });
        }
      });
    });
  }


  if (id === 'contact') {
    // Contact wizard steps logic
    let step = 1;
    const nextBtn = win.querySelector('#wizard-next');
    const backBtn = win.querySelector('#wizard-back');
    const cancelBtn = win.querySelector('#wizard-cancel');

    const updateWizard = () => {
      win.querySelectorAll('.wizard-step').forEach(w => w.classList.add('hidden'));
      win.querySelector(`#wizard-step-${step}`).classList.remove('hidden');

      if (step === 1) {
        backBtn.disabled = true;
        nextBtn.textContent = 'Next >';
      } else if (step === 2) {
        backBtn.disabled = false;
        nextBtn.textContent = 'Finish';
      } else if (step === 3) {
        backBtn.style.display = 'none';
        nextBtn.textContent = 'Close';
        cancelBtn.style.display = 'none';
      }
    };

    nextBtn.addEventListener('click', () => {
      playSystemSound('click');
      if (step === 1) {
        step = 2;
        updateWizard();
      } else if (step === 2) {
        // Validate basic inputs in connection wizard
        const name = win.querySelector('#wizard-name').value.trim();
        const email = win.querySelector('#wizard-email').value.trim();
        if (!name || !email) {
          playSystemSound('error');
          showClippySpeech("Oops! Please provide a name and email to proceed!");
          return;
        }
        
        step = 3;
        updateWizard();
        playSystemSound('victory');
      } else if (step === 3) {
        // Close window instance
        const inst = window.Win95WindowManager.windows['contact'];
        if (inst) inst.close();
      }
    });

    backBtn.addEventListener('click', () => {
      playSystemSound('click');
      if (step === 2) {
        step = 1;
        updateWizard();
      }
    });

    cancelBtn.addEventListener('click', () => {
      const inst = window.Win95WindowManager.windows['contact'];
      if (inst) inst.close();
    });
  }
}

// --- 8. Launch Sub-Programs / Applications ---

// A. MS-DOS Terminal
window.launchTerminal = function() {
  const termId = 'terminal';
  if (window.Win95WindowManager.windows[termId]) {
    window.Win95WindowManager.focus(termId);
    return;
  }

  const contentHTML = `
    <div class="terminal-window">
      <div class="terminal-history custom-scrollbar"></div>
      <div class="terminal-input-line">
        <span class="terminal-prompt">C:\\WINDOWS&gt;</span>
        <input type="text" class="terminal-input-box">
      </div>
    </div>
  `;

  new window.Win95Window(termId, "MS-DOS Prompt", contentHTML, {
    icon: '💻',
    width: 480,
    height: 320,
    onClose: () => {
      if (winInstance.terminalEngine) {
        winInstance.terminalEngine.stopMatrix();
      }
    }
  });

  const winInstance = window.Win95WindowManager.windows[termId];
  const container = document.getElementById(`window-${termId}`);
  winInstance.terminalEngine = new window.RetroTerminal(container);
};

// B. MS Paint Sketchpad
window.launchPaint = function() {
  const paintId = 'paint';
  if (window.Win95WindowManager.windows[paintId]) {
    window.Win95WindowManager.focus(paintId);
    return;
  }

  // Double-row classic color selections hexes
  const colors = [
    '#000000', '#808080', '#800000', '#808000', '#008000', '#008080', '#000080', '#800080', '#808040', '#004040', '#0080ff', '#004080', '#4000ff', '#804000',
    '#ffffff', '#c0c0c0', '#ff0000', '#ffff00', '#00ff00', '#00ffff', '#0000ff', '#ff00ff', '#ffff80', '#00ff80', '#80ffff', '#8080ff', '#ff8000', '#ff80ff'
  ];
  let swatchHTML = '';
  colors.forEach(col => {
    swatchHTML += `<div class="paint-color-swatch" style="background-color:${col};" title="${col}"></div>`;
  });

  const contentHTML = `
    <div class="window-menu-bar">
      <div class="window-menu-item" id="paint-clear-btn">Clear Canvas</div>
    </div>
    <div class="paint-layout" style="padding:4px;">
      <!-- Tools Shelf -->
      <div class="paint-toolbar border-outset" style="padding:2px;">
        <button class="win95-btn paint-tool-btn pressed" data-tool="brush" title="Brush">✏️</button>
        <button class="win95-btn paint-tool-btn" data-tool="eraser" title="Eraser">🧹</button>
        <div style="grid-column:span 2;height:1px;background:#808080;margin:4px 0;"></div>
        <button class="win95-btn paint-tool-btn pressed" data-size="2" title="Brush Small">●</button>
        <button class="win95-btn paint-tool-btn" data-size="5" title="Brush Medium" style="font-size:12px;">●</button>
        <button class="win95-btn paint-tool-btn" data-size="10" title="Brush Large" style="font-size:16px;">●</button>
      </div>
      <!-- Canvas Drawer -->
      <div style="display:flex;flex-direction:column;flex-grow:1;">
        <div class="paint-canvas-container">
          <canvas class="paint-canvas"></canvas>
        </div>
        <!-- Color shelf selection -->
        <div class="paint-color-shelf border-outset">
          <div class="paint-selected-preview"></div>
          <div class="paint-colors-grid">${swatchHTML}</div>
        </div>
      </div>
    </div>
  `;

  new window.Win95Window(paintId, "untitled - Paint", contentHTML, {
    icon: '🎨',
    width: 460,
    height: 355,
    resizable: true
  });

  const paintWin = document.getElementById(`window-${paintId}`);
  new window.RetroPaint(paintWin);
};

// C. Minesweeper Game
window.launchMinesweeper = function() {
  const mineId = 'minesweeper';
  if (window.Win95WindowManager.windows[mineId]) {
    window.Win95WindowManager.focus(mineId);
    return;
  }

  const contentHTML = `
    <div class="minesweeper-window border-outset">
      <div class="minesweeper-header border-inset" style="background:var(--win-grey);">
        <span class="minesweeper-counter" id="mine-count">010</span>
        <button class="win95-btn minesweeper-smiley">🙂</button>
        <span class="minesweeper-counter" id="game-time">000</span>
      </div>
      <div class="minesweeper-grid"></div>
    </div>
  `;

  new window.Win95Window(mineId, "Minesweeper", contentHTML, {
    icon: '💣',
    width: 220,
    height: 290,
    resizable: false,
    maximizable: false
  });

  const mineWin = document.getElementById(`window-${mineId}`);
  new window.RetroMinesweeper(mineWin);
};

// D. Winamp Media Player
window.launchWinamp = function(x = null, y = null) {
  const winampId = 'winamp';
  if (window.Win95WindowManager.windows[winampId]) {
    window.Win95WindowManager.focus(winampId);
    return;
  }

  const contentHTML = `
    <div class="winamp-container">
      <div class="winamp-display">
        <div class="winamp-track-info">
          <div class="winamp-title" id="winamp-title-display">1. 8-Bit Cyber Odyssey</div>
          <div style="display:flex;align-items:center;gap:10px;margin-top:4px;">
            <div class="winamp-time" id="winamp-time-display">00:00</div>
            <div class="winamp-visualizer"></div>
          </div>
        </div>
      </div>
      <div class="winamp-controls">
        <button class="winamp-ctrl-btn" id="winamp-play" title="Play">▶</button>
        <button class="winamp-ctrl-btn" id="winamp-pause" title="Pause">⏸</button>
        <button class="winamp-ctrl-btn" id="winamp-stop" title="Stop">■</button>
      </div>
      <div class="winamp-volume-container">
        <span>VOL</span>
        <input type="range" class="winamp-volume-slider" id="winamp-volume" min="0" max="1" step="0.05" value="0.5">
      </div>
    </div>
  `;

  new window.Win95Window(winampId, "Winamp", contentHTML, {
    icon: '📻',
    width: 220,
    height: 180,
    x: x,
    y: y,
    resizable: false,
    maximizable: false,
    onClose: () => {
      if (inst.winampEngine) {
        inst.winampEngine.stop();
      }
    }
  });

  const inst = window.Win95WindowManager.windows[winampId];
  const node = document.getElementById(`window-${winampId}`);
  inst.winampEngine = new window.RetroWinamp(node);
};

// --- 9. Display Properties Customizer Window ---
function openDisplayProperties() {
  const propId = 'display-properties';
  if (window.Win95WindowManager.windows[propId]) {
    window.Win95WindowManager.focus(propId);
    return;
  }

  const contentHTML = `
    <div class="retro-content-box" style="background:var(--win-grey);display:flex;flex-direction:column;height:100%;justify-content:space-between;">
      <div>
        <h3>Display Properties</h3>
        <p style="font-size:12px;margin:6px 0;">Customize your desktop background settings:</p>
        <fieldset class="border-outset" style="padding:15px;background:#c0c0c0;">
          <legend style="padding:0 6px;font-weight:bold;background:#c0c0c0;">Desktop Background</legend>
          <div style="display:flex;flex-direction:column;gap:8px;">
            <label style="font-size:12px;display:flex;align-items:center;gap:6px;">
              <input type="radio" name="bg-color" value="teal" checked> Classic Teal (#008080)
            </label>
            <label style="font-size:12px;display:flex;align-items:center;gap:6px;">
              <input type="radio" name="bg-color" value="blue"> Microsoft Blue (#000080)
            </label>
            <label style="font-size:12px;display:flex;align-items:center;gap:6px;">
              <input type="radio" name="bg-color" value="purple"> Synthwave Purple (#4a2d82)
            </label>
            <label style="font-size:12px;display:flex;align-items:center;gap:6px;">
              <input type="radio" name="bg-color" value="grid"> Retro Micro-Grid Grid
            </label>
          </div>
        </fieldset>
      </div>
      <div style="display:flex;justify-content:flex-end;gap:6px;border-top:1px solid #808080;padding-top:10px;">
        <button id="display-apply" class="win95-btn default-btn">Apply</button>
        <button id="display-close" class="win95-btn">Close</button>
      </div>
    </div>
  `;

  new window.Win95Window(propId, "Display Properties", contentHTML, {
    icon: '⚙️',
    width: 320,
    height: 270,
    resizable: false,
    maximizable: false
  });

  const win = document.getElementById(`window-${propId}`);
  const applyBtn = win.querySelector('#display-apply');
  const closeBtn = win.querySelector('#display-close');

  applyBtn.addEventListener('click', () => {
    playSystemSound('click');
    const selected = win.querySelector('input[name="bg-color"]:checked').value;
    const body = document.body;
    
    // Clear custom pattern class
    body.style.backgroundImage = 'none';

    if (selected === 'teal') {
      body.style.backgroundColor = '#008080';
    } else if (selected === 'blue') {
      body.style.backgroundColor = '#000080';
    } else if (selected === 'purple') {
      body.style.backgroundColor = '#4a2d82';
    } else if (selected === 'grid') {
      body.style.backgroundColor = '#008080';
      // Retro checker dot canvas pattern
      body.style.backgroundImage = `
        radial-gradient(#004d4d 20%, transparent 20%),
        radial-gradient(#004d4d 20%, transparent 20%)
      `;
      body.style.backgroundSize = '4px 4px';
      body.style.backgroundPosition = '0 0, 2px 2px';
    }

    showClippySpeech("Background properties applied successfully!");
  });

  closeBtn.addEventListener('click', () => {
    const inst = window.Win95WindowManager.windows[propId];
    if (inst) inst.close();
  });
}

// --- 10. Clippy Mascot Logic ---
function showClippySpeech(text) {
  const clippy = document.getElementById('clippy');
  const speech = document.getElementById('clippy-speech');
  
  speech.textContent = text;
  clippy.classList.remove('hidden');

  // OK Button click closes bubble
  const okBtn = document.getElementById('clippy-ok');
  const closeHandler = (e) => {
    e.stopPropagation();
    playSystemSound('click');
    clippy.classList.add('hidden');
    okBtn.removeEventListener('click', closeHandler);
  };
  okBtn.addEventListener('click', closeHandler);
}

function triggerClippyHelp() {
  const messages = [
    "Need assistance? Type commands in MS-DOS Command Prompt like 'matrix' or 'bsod' for fun easter eggs!",
    "Double-click folders to check out education status, certificates, or open source projects.",
    "Did you know you can play Minesweeper and paint directly from the Programs menu in Start?",
    "Right-click on the desktop to open properties and change background wallpapers!"
  ];
  const randText = messages[Math.floor(Math.random() * messages.length)];
  showClippySpeech(randText);
}

// --- 11. Shutdown / Reboot Animations ---
function triggerShutdown() {
  playSystemSound('close');
  
  // Show shutdown overlay
  const shutdownScreen = document.getElementById('shutdown-screen');
  shutdownScreen.classList.remove('hidden');

  // Hook reboot link to reload portfolio desktop
  const rebootLink = document.getElementById('reboot-link');
  rebootLink.addEventListener('click', (e) => {
    e.preventDefault();
    location.reload();
  });
}

window.triggerShutdown = triggerShutdown;

window.triggerBSOD = function() {
  // Synthesize flat tone warning
  if (isAudioEnabled && audioCtx) {
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = 'sine';
    osc.frequency.value = 350;
    gain.gain.setValueAtTime(0.04, audioCtx.currentTime);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start();
    osc.stop(audioCtx.currentTime + 1.5);
  }

  // Create standard BSOD full-screen element
  const bsod = document.createElement('div');
  bsod.style.cssText = 'position:fixed;top:0;left:0;width:100vw;height:100vh;background-color:#0000aa;color:#ffffff;font-family:Consolas, "Courier New", monospace;padding:40px;font-size:16px;z-index:999999;line-height:22px;';
  bsod.innerHTML = `
    <div style="background:#ffffff;color:#0000aa;display:inline-block;padding:2px 8px;font-weight:bold;margin-bottom:20px;">Windows</div>
    <p>A fatal exception 0E has occurred at 0028:C0011A3D in VXD VMM(01) + 00000A3D. The current application will be terminated.</p>
    <br>
    <p>*  Press any key to terminate the current application.</p>
    <p>*  Press CTRL+ALT+DEL again to restart your computer. You will lose any unsaved information in all applications.</p>
    <br>
    <p style="text-align:center;margin-top:40px;">Press any key to reboot...</p>
  `;
  document.body.appendChild(bsod);

  const reboot = () => {
    bsod.remove();
    location.reload();
  };

  // Click or keydown reboots
  window.addEventListener('keydown', reboot, { once: true });
  window.addEventListener('click', reboot, { once: true });
};
