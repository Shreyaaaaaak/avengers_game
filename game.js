/* ============================================================
   Avengers: Infinity Crisis — Game Logic
   ============================================================ */

// ── Data ────────────────────────────────────────────────────

const HEROES = [
  { id: 'ironman', icon: '🦾', name: 'Iron Man',    power: 'Tech Genius',     health: 80,  ability: 'Energy Blast'   },
  { id: 'thor',    icon: '⚡',  name: 'Thor',        power: 'God of Thunder',  health: 100, ability: 'Mjolnir Strike' },
  { id: 'widow',   icon: '🕷',  name: 'Black Widow', power: 'Master Spy',      health: 70,  ability: 'EMP Hack'       },
  { id: 'hulk',    icon: '💪',  name: 'Hulk',        power: 'Unlimited Rage',  health: 120, ability: 'SMASH'          },
];

const STONES = [
  { name: 'Mind',    color: '#F0A500', emoji: '🟡' },
  { name: 'Soul',    color: '#FF6B35', emoji: '🟠' },
  { name: 'Reality', color: '#E23636', emoji: '🔴' },
  { name: 'Space',   color: '#378ADD', emoji: '🔵' },
  { name: 'Time',    color: '#2dcca7', emoji: '🟢' },
  { name: 'Power',   color: '#9b59b6', emoji: '🟣' },
];

const STORY = {
  intro: {
    title: 'Thanos Rises',
    text: `The Infinity Gauntlet pulses with <span class="danger">devastating power</span>. Thanos has already claimed three Infinity Stones and stands on the brink of erasing half of all life in the universe.<br><br>
           S.H.I.E.L.D. has identified his next target: the <span class="highlight">Soul Stone</span> hidden in Wakanda. You have one shot to stop him. Choose your approach — the universe is counting on you.`,
    choices: [
      { text: 'Storm the Wakanda perimeter head-on',       next: 'assault'  },
      { text: 'Infiltrate the stone vault in secret',      next: 'stealth'  },
      { text: 'Rally the Wakandan forces for a stand',     next: 'rally'    },
    ],
  },

  assault: {
    title: 'Battle for Wakanda',
    text: `You breach the outer wall as Thanos\'s Black Order descends. Explosions light up the sky. Your hero tears through the outer ranks, but <span class="danger">Proxima Midnight</span> blocks your path — her spear crackling with cosmic energy. The Soul Stone vault is 300 metres behind her.<br><br>
           Every second counts.`,
    choices: [
      { text: 'Use your signature ability to push through', next: 'victory',     stoneReward: true              },
      { text: 'Draw her fire and create a distraction',     next: 'sacrifice',   healthCost: 30                 },
      { text: 'Call for backup — this is too risky alone',  next: 'rally_late'                                  },
    ],
  },

  stealth: {
    title: 'Into the Vault',
    text: `Silent. Swift. You slip past patrols using the chaos above as cover. The vault looms ahead — its Vibranium doors sealed with a <span class="highlight">biometric lock</span>. Behind you, sensors begin to trigger. Time is running out and the Soul Stone glows through the crystal window.`,
    choices: [
      { text: 'Bypass the lock using your skills',          next: 'victory',     stoneReward: true              },
      { text: 'Smash through — stealth is blown anyway',    next: 'assault',     healthCost: 15                 },
      { text: 'Wait for the perfect moment',                next: 'too_late'                                    },
    ],
  },

  rally: {
    title: 'War Cry',
    text: `You stand atop a Wakandan ridge, rallying warriors to your side. General Okoye leads the Dora Milaje in flanking formation. For a moment, the tide turns — Thanos\'s forces <span class="highlight">fall back</span>. But Thanos himself steps forward, Gauntlet raised.`,
    choices: [
      { text: 'Charge Thanos directly',                     next: 'final_stand'                                 },
      { text: 'Coordinate a synchronized group attack',     next: 'victory',     stoneReward: true              },
      { text: 'Try to reason with Thanos',                  next: 'too_late'                                    },
    ],
  },

  rally_late: {
    title: 'Avengers, Assemble',
    text: `The call echoes across the battlefield. <span class="highlight">Vision. Wanda. Sam.</span> They come running. Together you overwhelm Proxima Midnight and breach the vault. The Soul Stone floats before you — warm and ancient. Thanos screams in fury somewhere behind you.`,
    choices: [
      { text: 'Secure the stone and evacuate now',          next: 'victory',     stoneReward: true              },
      { text: 'Use the stone against Thanos immediately',   next: 'final_stand'                                 },
    ],
  },

  sacrifice: {
    title: 'Wounded but Standing',
    text: `Proxima\'s spear clips you — <span class="danger">pain ignites through your side</span>. But the distraction works. Cap appears from nowhere, shield slamming into her. The vault door swings open. The Soul Stone is right there, glowing.`,
    choices: [
      { text: 'Push through the pain and grab it',          next: 'victory',     stoneReward: true, healthCost: 10 },
      { text: 'Let Cap handle it — fall back and heal',     next: 'victory_shared', stoneReward: true             },
    ],
  },

  final_stand: {
    title: 'Face to Face with a God',
    text: `Thanos looms before you, the Gauntlet blazing with the power of three Stones. <span class="danger">"Perfectly balanced,"</span> he murmurs. The air shimmers. Your hero is the last thing standing between him and the Soul Stone.`,
    choices: [
      { text: 'Go for the Gauntlet — everything on this',   next: 'victory',     stoneReward: true, healthCost: 35 },
      { text: 'Stall until help arrives',                   next: 'victory_shared', stoneReward: true, healthCost: 20 },
    ],
  },

  too_late: {
    title: 'The Snap',
    text: `You were <span class="danger">half a second too slow</span>. Thanos closes his fist around the Soul Stone and the Gauntlet blazes with incomprehensible light. The ground shakes. Around you, warriors begin to dissolve into golden dust, reaching out with confused, fading hands.<br><br>
           The universe is halved in an instant.`,
    isDefeat: true,
    choices: [],
  },

  victory: {
    title: 'Stone Secured',
    isVictory: true,
    text: `The Soul Stone is in your hands — cool and heavy with the weight of every soul it holds. Thanos roars as his forces crumble. Without this Stone, the Gauntlet is incomplete. He retreats into a crackling portal, defeated — for now.<br><br>
           <span class="highlight">The universe breathes another day.</span> But this is only one battle. The war for the remaining stones has just begun.`,
    choices: [],
  },

  victory_shared: {
    title: 'United We Stand',
    isVictory: true,
    text: `It wasn\'t you alone — it never is. Side by side with your fellow Avengers, the Soul Stone is secured. Thanos retreats. For once, together, you were unstoppable.<br><br>
           <span class="highlight">Earth\'s Mightiest Heroes.</span>`,
    choices: [],
  },
};

// ── State ────────────────────────────────────────────────────

let state = {
  screen: 'start',   // 'start' | 'heroSelect' | 'game'
  hero:   null,
  scene:  'intro',
  health: 100,
  maxHealth: 100,
  stones: 0,
  log:    [],
  turn:   0,
};

// ── Helpers ──────────────────────────────────────────────────

function $(id) { return document.getElementById(id); }

function addLog(msg) {
  state.log.unshift({ text: msg, isNew: true });
  if (state.log.length > 6) state.log.pop();
  setTimeout(() => state.log.forEach(l => (l.isNew = false)), 800);
}

// ── Renderers ────────────────────────────────────────────────

function render() {
  const root = $('game-content');
  switch (state.screen) {
    case 'start':      renderStart(root);      break;
    case 'heroSelect': renderHeroSelect(root); break;
    case 'game':       renderGame(root);       break;
  }
}

function renderStart(root) {
  root.innerHTML = `
    <div class="header">
      <div class="logo">S.H.I.E.L.D. // Mission Log</div>
      <div class="mission-label">CLEARANCE: ALPHA</div>
    </div>
    <div style="padding: 2rem 0 1rem;">
      <div class="screen-title">AVENGERS</div>
      <div class="screen-sub">INFINITY CRISIS</div>
      <p class="tag-line">
        Thanos is near. The Infinity Stones are scattered.<br>
        You are Earth's last hope.
      </p>
      <button class="start-btn" onclick="beginGame()">Accept Mission</button>
      <p style="text-align:center; font-size:11px; color:var(--muted); margin-top:1.75rem; letter-spacing:2px;">
        A TEXT ADVENTURE
      </p>
    </div>`;
}

function renderHeroSelect(root) {
  root.innerHTML = `
    <div class="header">
      <div class="logo">Choose Your Hero</div>
      <div class="mission-label">STEP 1 OF 2</div>
    </div>
    <p style="font-size:12px; color:var(--muted); margin-bottom:1rem; letter-spacing:1px;">
      SELECT YOUR AVENGER — YOUR ABILITIES SHAPE EVERY CHOICE
    </p>
    <div class="hero-select" id="hero-grid"></div>
    <button class="start-btn" id="confirm-hero" onclick="confirmHero()"
            style="opacity:0.35; pointer-events:none;">
      Begin Mission ▶
    </button>`;

  const grid = $('hero-grid');
  HEROES.forEach(h => {
    const card = document.createElement('div');
    card.className = 'hero-card';
    card.id = 'hero-' + h.id;
    card.innerHTML = `
      <span class="hero-icon">${h.icon}</span>
      <div class="hero-name">${h.name}</div>
      <div class="hero-power">${h.power}</div>
      <div style="font-size:10px; color:#555; margin-top:5px;">HP: ${h.health}</div>`;
    card.onclick = () => selectHero(h);
    grid.appendChild(card);
  });
}

function renderGame(root) {
  const scene = STORY[state.scene];
  if (!scene) return;

  const hpPct   = Math.max(0, Math.round((state.health / state.maxHealth) * 100));
  const hpColor = hpPct > 60 ? '#3db83d' : hpPct > 30 ? '#F0A500' : '#E23636';

  root.innerHTML = `
    <div class="header">
      <div class="logo">${state.hero ? state.hero.icon + ' ' + state.hero.name : 'Avenger'}</div>
      <div class="mission-label">TURN ${state.turn + 1}</div>
    </div>

    <div class="stats-row">
      <div class="stat-card">
        <div class="stat-label">Health</div>
        <div class="stat-value" style="color:${hpColor}; font-size:15px;">
          ${state.health} / ${state.maxHealth}
        </div>
        <div class="health-bar">
          <div class="health-fill" style="width:${hpPct}%; background:${hpColor};"></div>
        </div>
      </div>
      <div class="stat-card">
        <div class="stat-label">Stones Secured</div>
        <div class="stat-value">${state.stones} / 6</div>
      </div>
      <div class="stat-card">
        <div class="stat-label">Ability</div>
        <div class="stat-value" style="font-size:10px; color:var(--marvel-gold); margin-top:4px; letter-spacing:1px;">
          ${state.hero ? state.hero.ability : '—'}
        </div>
      </div>
    </div>

    <div class="stone-row">
      ${STONES.map((s, i) => `
        <div class="stone ${i < state.stones ? 'collected' : 'missing'}"
             style="${i < state.stones ? `background:${s.color}33; border-color:${s.color}` : ''}"
             title="${s.name} Stone">
          ${i < state.stones ? s.emoji : '⬜'}
        </div>`).join('')}
    </div>

    <div class="scene-box">
      <div class="scene-title">${scene.title}</div>
      <div class="scene-text">${scene.text}</div>
    </div>

    <div class="choices" id="choices-box"></div>

    <div class="log-box">
      ${state.log.map((l, i) =>
        `<div class="log-entry ${i === 0 ? 'new' : ''}">› ${l.text}</div>`
      ).join('')}
    </div>`;

  buildChoices(scene);
}

function buildChoices(scene) {
  const box = $('choices-box');

  // Victory
  if (scene.isVictory) {
    box.innerHTML = `
      <div style="text-align:center; padding:1rem 0;">
        <div class="outcome-icon">🏆</div>
        <button class="restart-btn" onclick="restartGame()">
          Play Again — New Threat Emerges
        </button>
      </div>`;
    return;
  }

  // Defeat
  if (scene.isDefeat) {
    box.innerHTML = `
      <div style="text-align:center; padding:1rem 0;">
        <div class="outcome-icon">💀</div>
        <button class="restart-btn" onclick="restartGame()"
                style="background:#1a1a1a; border:1px solid var(--border);">
          The Snap Undone — Try Again
        </button>
      </div>`;
    return;
  }

  // Normal choices
  (scene.choices || []).forEach((choice, i) => {
    const btn = document.createElement('button');
    btn.className = 'choice-btn';
    btn.innerHTML = `
      <span class="choice-key">${String.fromCharCode(65 + i)}</span>
      ${choice.text}`;
    btn.onclick = () => makeChoice(choice);
    box.appendChild(btn);
  });
}

// ── Actions ──────────────────────────────────────────────────

function selectHero(hero) {
  state.hero      = hero;
  state.health    = hero.health;
  state.maxHealth = hero.health;

  document.querySelectorAll('.hero-card').forEach(c => c.classList.remove('selected'));
  const card = $('hero-' + hero.id);
  if (card) card.classList.add('selected');

  const btn = $('confirm-hero');
  if (btn) {
    btn.style.opacity      = '1';
    btn.style.pointerEvents = 'auto';
  }
}

function confirmHero() {
  if (!state.hero) return;
  state.screen = 'game';
  state.scene  = 'intro';
  addLog('Mission started. Hero: ' + state.hero.name);
  render();
}

function makeChoice(choice) {
  state.turn++;

  // Apply effects
  if (choice.healthCost) {
    state.health = Math.max(0, state.health - choice.healthCost);
    addLog('Took damage: -' + choice.healthCost + ' HP');
  }
  if (choice.stoneReward) {
    state.stones = Math.min(6, state.stones + 1);
    addLog('Soul Stone secured! Total: ' + state.stones);
  }

  const truncated = choice.text.length > 48
    ? choice.text.substring(0, 48) + '…'
    : choice.text;
  addLog(truncated);

  // Transition
  if (state.health <= 0) {
    state.scene = 'too_late';
  } else if (choice.next) {
    state.scene = choice.next;
  }

  render();
}

function beginGame() {
  state.screen = 'heroSelect';
  render();
}

function restartGame() {
  state = {
    screen:    'heroSelect',
    hero:      null,
    scene:     'intro',
    health:    100,
    maxHealth: 100,
    stones:    0,
    log:       [],
    turn:      0,
  };
  render();
}

// ── Boot ─────────────────────────────────────────────────────

render();
